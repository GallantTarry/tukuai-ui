# 🎨 TuKuai-UI

[English](./README.md) | 简体中文

> **开箱即用的毛玻璃音频 & 视频 Web Components**——单文件、零依赖、内置 5 套主题。  
> 直接放进纯 HTML、Markdown/Docsify 博客、React、Vue 或 SSR 框架里即可使用。

[![npm version](https://img.shields.io/npm/v/tukuai-ui.svg)](https://www.npmjs.com/package/tukuai-ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](#)

---

## ✨ 特性

* **两个原生自定义标签**：`<tukuai-audio>` 和 `<tukuai-player>`，能写 HTML 的地方就能直接用。
* **内置 5 套精致主题**：`dark`（默认）、`light`、`sunset`、`ocean`、`neon`。
* **桌面与触屏全兼容**：基于 Pointer Events，鼠标、触控板和手机端都能顺滑拖动进度条与音量。
* **完整视频交互体验**：控制栏自动隐藏、一键截帧下载、全屏切换、支持 `muted`/`autoplay`，遇到无 CORS 头的视频直链自动降级起播。
* **零负担且兼容 SSR**：样式自注入、SPA 切页自动清理监听释放内存、在服务端渲染环境下安全跳过不报错。

---

## 🚀 快速上手

### 方式一：浏览器 CDN 引入（零构建）

```html
<script src="https://cdn.jsdelivr.net/npm/tukuai-ui@1/tukuai-ui.min.js"></script>

<!-- 音频播放器 -->
<tukuai-audio
  theme="dark"
  url="https://example.com/music.mp3"
  name="For River"
  artist="Kan Gao"
  cover="https://example.com/cover.jpg"
  loop>
</tukuai-audio>

<!-- 视频播放器 -->
<tukuai-player
  theme="neon"
  url="https://example.com/demo.mp4"
  title="演示片段"
  pic="https://example.com/poster.jpg">
</tukuai-player>
```

### 方式二：通过 npm 安装（Vite / React / Vue / Next.js）

```bash
npm install tukuai-ui
```

```js
// 引入即自动注册 <tukuai-audio> 与 <tukuai-player>
import 'tukuai-ui';
```

### 方式三：单文件直接拷贝

从 [Releases](https://github.com/GallantTarry/tukuai-ui/releases) 下载 `tukuai-ui.min.js`，通过 `<script src="./tukuai-ui.min.js"></script>` 引入即可。

---

## 🎨 内置主题

通过 `theme` 属性切换主题（同时向下兼容 `mode` 属性）：

| 主题名 | 风格说明 |
| :--- | :--- |
| `dark` *(默认)* | 深邃黑曜毛玻璃 + 翠绿至湛蓝渐变 |
| `light` | 柔粉淡紫浅色磨砂 + 粉紫青渐变 |
| `sunset` | 暖棕暮光毛玻璃 + 琥珀日落光效 |
| `ocean` | 深海蔚蓝毛玻璃 + 天蓝靛青渐变 |
| `neon` | 暗夜紫晶毛玻璃 + 霓虹洋红青光效 |

```html
<tukuai-audio theme="ocean" url="./track.mp3" name="海浪声"></tukuai-audio>
<tukuai-player theme="sunset" url="./clip.mp4" title="日落延时"></tukuai-player>
```

---

## 📚 属性速查表

### `<tukuai-audio>`

| 属性 | 兼容别名 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `url` | `src` | `""` | 音频文件地址（支持 `.mp3`、`.wav`、`.flac`、`.ogg` 等） |
| `name` | `title` | `"Unknown Audio"` | 曲目名称 |
| `artist` | `author` | `""` | 歌手 / 副标题 |
| `cover` | `pic` | 内置占位图 | 封面图片地址 |
| `theme` | `mode` | `"dark"` | `dark` \| `light` \| `sunset` \| `ocean` \| `neon` |
| `loop` | — | `false` | 单曲循环（写 `loop` 或 `loop="true"` 开启） |

### `<tukuai-player>`

| 属性 | 兼容别名 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `url` | `src` | `""` | 视频文件地址（`.mp4`、`.webm` 等） |
| `title` | — | `"TuKuai Video"` | 截帧保存时的文件名前缀 |
| `pic` | `poster` | `""` | 视频封面图地址 |
| `theme` | `mode` | `"dark"` | `dark` \| `light` \| `sunset` \| `ocean` \| `neon` |
| `loop` | — | `false` | 循环播放 |
| `autoplay` | — | `false` | 自动播放（浏览器通常要求同时加 `muted`） |
| `muted` | — | `false` | 默认静音 |
| `crossorigin` | — | `"anonymous"` | 跨域模式（用于截帧），设为 `"none"` 可禁用 |

> 所有属性均支持动态响应，通过 `element.setAttribute(...)` 修改后会实时更新播放器状态。

---

## 🛠️ 重新压缩

```bash
npm run build
```

---

## 📄 License

[MIT](./LICENSE) © TuKuai