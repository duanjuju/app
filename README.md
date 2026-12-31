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

## 数据与隐私

WLai 不把项目素材上传到自己的服务器。使用在线模型生成时，相关内容会发送到你自己配置的模型服务，请按所选服务商的条款使用。

## 反馈

请在本仓库的 [Issues](https://github.com/duanjuju/app/issues) 提交问题，并写明系统版本、WLai 版本和复现步骤。不要在 Issue 中贴账号、API Key 或 Cookie。
