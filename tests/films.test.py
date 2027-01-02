"""Check the published HLS, MP4 and WebM assets without a browser or the original recordings."""
from pathlib import Path
import re
import struct


def check_faststart(path):
    size = path.stat().st_size
    with path.open("rb") as file:
        moov = False
        while file.tell() + 8 <= size:
            offset = file.tell()
            length, kind = struct.unpack(">I4s", file.read(8))
            assert 8 <= length <= size - offset, path
            if kind == b"mdat":
                assert moov and length > 8, path
                return
            if kind == b"moov":
                metadata = file.read(length - 8)
                assert b"avc1" in metadata and b"mp4a" in metadata, path
                moov = True
            file.seek(offset + length)
    raise AssertionError(f"Missing media data: {path}")


def check_webm(path):
    with path.open("rb") as file:
        header = file.read(8192)
    assert header.startswith(b"\x1a\x45\xdf\xa3") and b"webm" in header, path
    assert b"V_VP8" in header and b"A_VORBIS" in header, path


def check_independent_segment(data, path):
    # Reassemble the first video PES before looking for H.264 parameter sets and an IDR.
    video = bytearray()
    pid = None
    for offset in range(0, len(data), 188):
        packet = data[offset:offset + 188]
        if not packet[3] & 0x10:
            continue
        stream = ((packet[1] & 0x1f) << 8) | packet[2]
        payload = packet[5 + packet[4]:] if packet[3] & 0x20 else packet[4:]
        if packet[1] & 0x40:
            if stream == pid:
                break
            if not payload.startswith(b"\x00\x00\x01\xe0"):
                continue
            pid = stream
            payload = payload[9 + payload[8]:]
        if stream == pid:
            video.extend(payload)
    types = [unit[0] & 31 for unit in video.split(b"\x00\x00\x01")[1:] if unit]
    assert 5 in types and {7, 8} <= set(types[:types.index(5)]), (path, types)


root = Path(__file__).resolve().parents[1]
assets = root / "assets"
films = assets / "films"
app = (assets / "app.js").read_text(encoding="utf-8")
html = (root / "index.html").read_text(encoding="utf-8")
titles = ["冰上打手", "棒球", "别太快把握遗忘", "迟来的重逢", "机甲", "如愿"]
cards = re.findall(r"title: '([^']+)', duration: '(\d+):(\d+)'", app)
assert [row[0] for row in cards] == titles
assert not (assets / "cinema" / "drama.mp4").exists()
assert "drama.mp4" not in html + app
assert "hls.light.min.js" in app and (assets / "vendor/hls.js/hls.light.min.js").is_file()
assert "hls.light.min.js" not in html
assert "assets/media-config.js" in html and (assets / "media-config.js").is_file()
config = (assets / "media-config.js").read_text(encoding="utf-8")
assert "WLAI_MEDIA_BASE" in app and "WLAI_MEDIA_BASES" in app and "WLAI_MEDIA_BASES" in config
mirrors = re.findall(r"'(https://[^']+)'", config)
assert len(mirrors) >= 3 and all("duanjuju/app" in mirror for mirror in mirrors), mirrors
assert sorted(films.rglob("*.mp4")) == [films / f"{n:02d}/film.mp4" for n in range(1, len(cards) + 1)]
for source in (assets / "shop-full.mp4", assets / "tutorial.mp4", assets / "cinema/demo.mp4"):
    check_faststart(source)
for name in ("shop", "tutorial", "cinema/demo"):
    check_faststart(assets / f"{name}-lite.mp4")
    check_webm(assets / f"{name}.webm")
    assert f'href="assets/{name}-lite.mp4"' in html

for number, (title, minute, second) in enumerate(cards, start=1):
    directory = films / f"{number:02d}"
    poster = (directory / "poster.webp").read_bytes()
    assert poster[8:12] == b"WEBP", title
    lines = (directory / "index.m3u8").read_text(encoding="utf-8").splitlines()
    assert lines[0] == "#EXTM3U" and lines[-1] == "#EXT-X-ENDLIST", title
    assert "#EXT-X-PLAYLIST-TYPE:VOD" in lines and "#EXT-X-INDEPENDENT-SEGMENTS" in lines
    durations = [float(line[8:].split(",")[0]) for line in lines if line.startswith("#EXTINF:")]
    parts = [line for line in lines if line and not line.startswith("#")]
    target_duration = int(next(line.split(":", 1)[1] for line in lines if line.startswith("#EXT-X-TARGETDURATION:")))
    assert target_duration == 3, title
    assert len(parts) == len(durations) > 2
    assert durations[:2] == [1.5, 1.5], title
    assert all(duration == 3 for duration in durations[2:-1]), title
    assert 0 < durations[-1] <= 3, title
    assert 0 <= sum(durations) - (int(minute) * 60 + int(second)) < 1, title
    assert sorted(file.name for file in directory.glob("*.ts")) == parts
    check_faststart(directory / "film.mp4")
    check_webm(directory / "film.webm")
    assert f'href="assets/films/{number:02d}/film.mp4">{title}</a>' in html
    for i, part in enumerate(parts):
        assert part == f"part-{i:03d}.ts"
        data = (directory / part).read_bytes()
        assert data and len(data) % 188 == 0 and set(data[::188]) == {0x47}, part
        check_independent_segment(data, directory / part)

print("All six playlists, independent segments, posters, fast-start MP4s and WebM fallbacks passed.")
