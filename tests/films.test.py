"""Check the published HLS assets without needing a browser or the original recordings."""
from pathlib import Path
import re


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
assert "hls.light.min.js" in html and (assets / "vendor/hls.js/hls.light.min.js").is_file()
assert not list(films.rglob("*.mp4"))

for number, (title, minute, second) in enumerate(cards, start=1):
    directory = films / f"{number:02d}"
    poster = (directory / "poster.webp").read_bytes()
    assert poster[8:12] == b"WEBP", title
    lines = (directory / "index.m3u8").read_text(encoding="utf-8").splitlines()
    assert lines[0] == "#EXTM3U" and lines[-1] == "#EXT-X-ENDLIST", title
    assert "#EXT-X-PLAYLIST-TYPE:VOD" in lines and "#EXT-X-INDEPENDENT-SEGMENTS" in lines
    durations = [float(line[8:].split(",")[0]) for line in lines if line.startswith("#EXTINF:")]
    parts = [line for line in lines if line and not line.startswith("#")]
    assert len(parts) == len(durations) > 1
    assert 0 <= sum(durations) - (int(minute) * 60 + int(second)) < 1, title
    assert sorted(file.name for file in directory.glob("*.ts")) == parts
    for i, part in enumerate(parts):
        assert part == f"part-{i:03d}.ts"
        data = (directory / part).read_bytes()
        assert data and len(data) % 188 == 0 and set(data[::188]) == {0x47}, part

print("All six HLS playlists, durations, segment files and posters passed.")
