# WLai · AI 视频导演工作台

**从剧本分镜到配乐，在一张画布上完成。**

选出这次要拍的集数或场次，让画布助手整理人物造型、场景和道具，给每个镜头配上参考图。画面出来后，直接对着视频试听旁白和配乐。

[观看 8 分 37 秒初级教程](https://duanjuju.github.io/app/#demo) · [成片展示](https://duanjuju.github.io/app/#films) · [v1.0.0 新功能](WLai-v1.0.0-changelog.md) · [官网下载](https://duanjuju.github.io/app/#download) · [分享二维码卡片](https://duanjuju.github.io/app/assets/wlai-share-card.png)

[![点击观看 WLai 从剧本到视频的实机演示](assets/cinema/ai-cinema.webp)](https://duanjuju.github.io/app/#demo)

## 在一张画布上逐镜创作

- **角色跨场复用**。长剧本分批提取资产，一套定妆图可以用于多个镜头。
- **整场批量建卡**。预览分镜并逐镜调整提示词，再为当前场次的视频分镜链接匹配的素材。
- **多版并排对比**。编辑或重新生成时保留旧版本，等待生成时可切换到其他项目继续工作。
- **按镜号集中下载**。在画布助手里输入「批量下载视频」，选择文件夹保存本页已生成的视频。

## v1.0.0 新增与优化

- **按场整理剧本**。从剧本附件提取资产后，可生成 Word 整理稿。每场的角色、场景和道具列在一起，原有动作和台词保留，接着就能拆分镜。
- **分集制作**。可以只选第 3 集和第 8 集，也能按电影场次做分镜。多集任务会先保存已完成的稿件，再补齐缺失部分。
- **带货视频卡**。把口播和商品图放进同一张卡，搭配人物三视图、场景和声音，复核台词与动作后生成视频。
- **画布音乐工作台**。为同一段画面试听不同配乐，沿波形裁剪录音，按画布顺序合并音频。人声可在本机转写，逐句回听、改字并复制为 SRT 字幕。
- **分场对话与创作预设**。在悬浮助手里按场次继续讨论，查看执行进度。常用画幅、时长等参数可以按模型保存。

## 下载 WLai v1.0.0

| 系统 | GitHub 源站 | CDN 加速 |
| --- | --- | --- |
| Windows x64 | [EXE](https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-win-x64-v1.0.0.exe) · [ZIP](https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-win-x64-v1.0.0.zip) | [EXE](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-win-x64-v1.0.0.exe) · [ZIP](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-win-x64-v1.0.0.zip) |
| macOS Apple Silicon（M 系列） | [DMG](https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-arm64-v1.0.0.dmg) · [ZIP](https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-arm64-v1.0.0.zip) | [DMG](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-arm64-v1.0.0.dmg) · [ZIP](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-arm64-v1.0.0.zip) |
| macOS Intel | [DMG](https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-x64-v1.0.0.dmg) · [ZIP](https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-x64-v1.0.0.zip) | [DMG](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-x64-v1.0.0.dmg) · [ZIP](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v1.0.0/WLai-mac-x64-v1.0.0.zip) |

升级时请先退出 WLai，再下载对应系统的安装包并按提示安装。

[版本说明](https://github.com/duanjuju/app/releases/tag/v1.0.0) · [SHA-256 校验清单](https://github.com/duanjuju/app/releases/download/v1.0.0/SHA256SUMS.txt) · [MD5 校验清单](https://github.com/duanjuju/app/releases/download/v1.0.0/MD5SUMS.txt)

CDN 加速由第三方 ghproxy.net 提供，也可直接使用 GitHub 源站。

## 视频加速

成片、教程和带货短片默认先读本站 `assets/` 下的视频，公共镜像仅作备用。直接打开本地 `index.html` 时不访问镜像，也不加载 HLS。

六部成片的 HLS 前两片各 1.5 秒，之后每片 3 秒，尾片按剩余时长收尾。每片都从独立关键帧开始。重新切片时，一起发布播放列表和分片，更新 `assets/app.js` 的 `filmVersion` 和 `index.html` 的脚本版本。hls.js 请求播放列表和分片时使用相同的版本号。本地 FFmpeg 和原生 HLS 仍按列表中的文件名读取分片，自建 CDN 需同步刷新缓存。

1. iPhone、iPad（含桌面模式）看成片时先播放本站 MP4，再尝试 HLS，优先使用系统原生播放器。其他支持 H.264 的设备先试 HLS；加载 `hls.js` 最多等 3.5 秒。支持 WebM 的设备也可使用 WebM 备份。
2. 播放中点「下一部」或直接选片，先停止旧片，再用刚才播通的站点和格式从头播放新片。返回「全部成片」后重新选片恢复默认顺序。
3. 连续换片时，沿用的线路有备选且 3 秒未收到媒体数据，就自动尝试下一条线路。hls.js 发起首个 TS 请求后单独给它 3 秒响应时间。首片仍在下载时不提前切换，也不弹出无进展提示；单条线路起播仍最多等 8 秒。
4. 一般情况下，前台连续 4 秒无进展时提供「切换线路」（有备用时）和「打开原视频」。起播等 8 秒，已开始播放后卡住等 12 秒，之后自动换源；连续 24 秒无进展则停止自动切换，显示「重试」。暂停和后台停留不计时。
5. 系统要求再次点击时显示「点击播放」。同一部影片换源或重试时尽量保留播放位置。

在 `assets/media-config.js` 的 `window.WLAI_MEDIA_BASES` 里增删或调整公共镜像，`[]` 表示关闭公共镜像。镜像可能限速、失效或不支持大文件；仅视频资源会经第三方转发，不要往仓库放敏感文件。

如果要换成自己的对象存储 / CDN，把 `window.WLAI_MEDIA_BASE`（末尾不加斜杠）设为 CDN 根地址。除 iPhone、iPad 的成片仍优先本站外，自建 CDN 排在本站之前。按本站路径上传 `assets/films/01` 到 `06`（`index.m3u8`、`part-*.ts`、`film.mp4`、`film.webm`）及 `assets/app.js` 中引用的教程和带货视频。自建 CDN 需要：

- 使用 HTTPS，并配置跨域响应头 `Access-Control-Allow-Origin`（`hls.js` 通过 XHR 请求播放列表和分片）
- 正确设置 MIME：`.m3u8` 为 `application/vnd.apple.mpegurl`，`.ts` 为 `video/mp2t`
- 支持 Range 请求，并在节点上缓存 `.ts` 分片与 mp4
- 面向国内微信和手机用户时，优先选择国内节点（如腾讯云 COS + CDN、阿里云 OSS + CDN）

### 成片播放验收

运行 `python tests/films.test.py` 检查六部成片的播放列表、分片与备用文件。安装 Playwright、serve-static 和 Chrome 后，运行 `node tests/playback.test.cjs` 检查选源、弱网切换、暂停、重试和进度恢复。设备模拟不能替代 iPhone 真机验收。

上线前，用曾出现黑屏的 iPhone 在 Safari 和微信中打开同一份 HTTPS 候选版本，分别用 Wi-Fi 和蜂窝网络验证：

1. 从 `#films` 进入，六部影片各播一次。《冰上打手》退出重开至少 5 次，确认有画面、声音且进度不一直停在 `0:00`。
2. 第一部刚出画就点「下一部」，再在播放中直接从列表选片。快速连点不同影片，确认旧片声音停止，只有最后选中的影片从头播放。
3. 拖动到片中，暂停后切到后台再回来，确认没有自行播放或换片。恢复播放后点「下一部」，确认没有沿用上一部的播放位置。
4. 在测试环境阻断首选 MP4，分别验证自动切换和「切换线路」能进入原生 HLS 并出画。再直接换片，确认优先使用刚播通的 HLS。恢复网络后验证「重试」。若系统要求点击，应能手动继续。

若仍出现黑屏，记录机型、iOS 和微信版本、网络、片名、停留时间及「打开原视频」能否播放，保留录屏再排查。

## 数据与隐私

WLai 不把项目素材上传到自己的服务器。使用在线模型生成时，相关内容会发送到你自己配置的模型服务，请按所选服务商的条款使用。

## 反馈

请在本仓库的 [Issues](https://github.com/duanjuju/app/issues) 提交问题，并写明系统版本、WLai 版本和复现步骤。不要在 Issue 中贴账号、API Key 或 Cookie。
