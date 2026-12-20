# WLai · AI 视频导演工作台

**一份剧本，拆出整场分镜。**

让画布助手从剧本中提取人物、场景和关键道具，批量创建分镜并关联参考图。想换个拍法，保留原片再生成一版，放在一起选。

[观看 3 分 31 秒实机演示](https://duanjuju.github.io/app/#demo) · [v0.1.7 新功能](WLai-v0.1.7-changelog.md) · [官网下载](https://duanjuju.github.io/app/#download) · [分享二维码卡片](https://duanjuju.github.io/app/assets/wlai-share-card.png)

[![点击观看 WLai 从剧本到视频的实机演示](assets/wlai-v0.1.7.jpg)](https://duanjuju.github.io/app/#demo)

## 在一张画布上逐镜创作

- **角色跨场复用**。长剧本分批提取资产，一套定妆图可以用于多个镜头。
- **整场批量建卡**。预览分镜并逐镜调整提示词，再为当前场次的视频分镜链接匹配的素材。
- **多版并排对比**。编辑或重新生成时保留旧版本，等待生成时可切换到其他项目继续工作。
- **按镜号集中下载**。在画布助手里输入「批量下载视频」，选择文件夹保存本页已生成的视频。

## 下载 WLai v0.1.7

| 系统 | GitHub 源站 | CDN 加速 |
| --- | --- | --- |
| Windows x64 | [下载](https://github.com/duanjuju/app/releases/download/v0.1.7/WLai-win-x64-v0.1.7.exe) | [下载](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v0.1.7/WLai-win-x64-v0.1.7.exe) |
| macOS Apple Silicon（M 系列） | [下载](https://github.com/duanjuju/app/releases/download/v0.1.7/WLai-mac-arm64-v0.1.7.dmg) | [下载](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v0.1.7/WLai-mac-arm64-v0.1.7.dmg) |
| macOS Intel | [下载](https://github.com/duanjuju/app/releases/download/v0.1.7/WLai-mac-x64-v0.1.7.dmg) | [下载](https://ghproxy.net/https://github.com/duanjuju/app/releases/download/v0.1.7/WLai-mac-x64-v0.1.7.dmg) |

升级时请先退出 WLai，再下载对应系统的安装包并按提示安装。每个安装包的 SHA-256 校验值可在 [GitHub Release](https://github.com/duanjuju/app/releases/tag/v0.1.7) 查看。

[下载 ZIP 包](https://github.com/duanjuju/app/releases/tag/v0.1.7) · [SHA-256 校验清单](https://github.com/duanjuju/app/releases/download/v0.1.7/SHA256SUMS.txt)

CDN 加速由第三方 ghproxy.net 提供，也可直接使用 GitHub 源站。

## 数据与隐私

WLai 不把项目素材上传到自己的服务器。使用在线模型生成时，相关内容会发送到你自己配置的模型服务，请按所选服务商的条款使用。

## 反馈

请在本仓库的 [Issues](https://github.com/duanjuju/app/issues) 提交问题，并写明系统版本、WLai 版本和复现步骤。不要在 Issue 中贴账号、API Key 或 Cookie。
