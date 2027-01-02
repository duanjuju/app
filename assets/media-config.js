/*
 * 视频加速配置（免费 GitHub 镜像 / 自建 CDN）
 *
 * 默认先尝试本站，再按 WLAI_MEDIA_BASES 的顺序尝试备用镜像。
 * 配置 WLAI_MEDIA_BASE 后优先使用自建 CDN，但 iPhone/iPad 成片仍优先本站。
 * 直接换片优先沿用已播通的线路，3 秒无数据时提前尝试备选。
 * 常规起播 8 秒、播放中 12 秒无进展时自动切换，连续 24 秒无进展时提供重试。
 *
 * 每个地址都是「前缀 + 原文件路径」，例如：
 *   前缀：https://gh-proxy.com/https://raw.githubusercontent.com/duanjuju/app/main
 *   请求：https://gh-proxy.com/https://raw.githubusercontent.com/duanjuju/app/main/assets/films/01/index.m3u8
 *
 * 说明：
 * - 镜像都是第三方公益服务，可能限速、失效或调整域名。直接在这里增删或调整顺序即可，无需改代码。
 * - jsDelivr 单文件上限 20MB，只能加速 HLS 分片和较小的 mp4/webm；超过 20MB 的 mp4 会被它拒绝并自动换下一个。
 * - 仓库改名、改默认分支后，需要同步修改下面地址里的 duanjuju/app/main 与 duanjuju/app@main。
 * - 镜像只用于视频资源；HTML/CSS/JS 仍由 GitHub Pages 提供。视频会经第三方转发，不要往仓库放敏感文件。
 * - 想换成自己的对象存储 / CDN：把根地址填到 WLAI_MEDIA_BASE（末尾不加斜杠），它会排在镜像之前。
 * - 把 WLAI_MEDIA_BASES 设为 [] 可关闭公共镜像；同时清空 WLAI_MEDIA_BASE 则只从本站读取。
 */
window.WLAI_MEDIA_BASE = '';

window.WLAI_MEDIA_BASES = [
  'https://gh-proxy.com/https://raw.githubusercontent.com/duanjuju/app/main',
  'https://gh-proxy.org/https://raw.githubusercontent.com/duanjuju/app/main',
  'https://fastgit.cc/https://raw.githubusercontent.com/duanjuju/app/main',
  'https://github.ednovas.xyz/https://raw.githubusercontent.com/duanjuju/app/main',
  'https://cdn.jsdelivr.net/gh/duanjuju/app@main',
];
