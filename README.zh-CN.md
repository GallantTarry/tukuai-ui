<div align="center">

# 🎨 TuKuai-UI

**零依赖、毛玻璃流光风格的原生音视频 Web Components —— 引入一个脚本，随处可用。**

[![Version](https://img.shields.io/badge/version-1.0.0-10b981?style=flat-square)](https://github.com/GallantTarry/TuKuai-UI/releases)
[![License](https://img.shields.io/badge/license-MIT-3b82f6?style=flat-square)](./LICENSE)
[![Dependencies](https://img.shields.io/badge/零外部依赖-Vanilla%20JS-8b5cf6?style=flat-square)](#)
[![Web Components](https://img.shields.io/badge/Web%20Components-原生组件-06b6d4?style=flat-square)](#)

[English](./README.md) | 简体中文

[在线演示](https://gallanttarry.github.io/TuKuai-UI/) · [快速上手](#-快速上手) · [内置主题](#-内置主题) · [属性文档](#-属性说明)

<br />

<!-- 替换为你的多主题预览拼图或首屏展示图 -->
<img src="./assets/preview-banner.png" alt="TuKuai-UI 效果预览" width="820" />

</div>

---

## ✨ 核心特性

- **单文件、零依赖**：基于原生 HTML5 媒体标签与 Custom Elements 实现，样式自动注入且内置防重复注册保护，无需任何第三方框架或额外 CSS 文件。
- **5 套毛玻璃流光主题**：内置 `dark`、`light`、`sunset`、`ocean`、`cyberpunk` 五套配色方案，全面支持 `backdrop-filter` 磨砂玻璃质感与霓虹微光。
- **`<tukuai-audio>` 音频播放器**：
    - 封面播放按钮丝滑动效：暂停时居中大圆钮展示，播放时自动缩小并滑至右下角安全区。
    - 可拖拽流光胶囊进度条，支持缓冲进度显示与发光滑块。
    - 悬停向上浮出的纵向音量槽、一键静音及单曲循环开关。
- **`<tukuai-player>` 视频播放器**：
    - 毛玻璃外框搭配底部环境呼吸霓虹光晕，自带移动端 16:9 响应式适配。
    - 中央微光播放大圆钮，播放时鼠标闲置 2.5 秒自动隐藏底部控制栏。
    - 内置 **HTML5 Canvas 一键高清截帧**（自动下载 PNG）、悬停展开音量条、按钮与双击全屏切换。

---

## 📸 交互展示

<!-- 替换为 5~8 秒轻量交互动图 -->
| 音频组件（`<tukuai-audio>`） | 视频组件（`<tukuai-player>`） |
| :---: | :---: |
| ![音频交互演示](./assets/demo-audio.gif) | ![视频交互演示](./assets/demo-video.gif) |

---

## 🚀 快速上手

### 1. 引入脚本

通过 **jsDelivr CDN** 引入（推荐）：

```html
<script src="[https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@1.0.0/dist/tukuai-ui.min.js](https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@1.0.0/dist/tukuai-ui.min.js)"></script>
```

或下载 `tukuai-ui.min.js` 进行本地引入：

```html
<script src="./dist/tukuai-ui.min.js"></script>
```

### 2. 直接写入 HTML 标签

支持原生 HTML、Markdown 静态博客（如 Docsify、Hexo、VitePress）以及任意支持 Web Components 的前端框架。

**音频播放器示例：**

```html
<tukuai-audio
  mode="dark"
  url="[https://example.com/music.mp3](https://example.com/music.mp3)"
  name="For River"
  artist="Kan Gao"
  cover="[https://example.com/cover.jpg](https://example.com/cover.jpg)"
  loop>
</tukuai-audio>
```

**视频播放器示例：**

```html
<tukuai-player
  mode="ocean"
  url="[https://example.com/video.mp4](https://example.com/video.mp4)"
  title="演示视频"
  pic="[https://example.com/poster.jpg](https://example.com/poster.jpg)">
</tukuai-player>
```

---

## 🎨 内置主题

只需在 `<tukuai-audio>` 或 `<tukuai-player>` 上设置 `mode` 属性即可切换：

| `mode` 值 | 视觉风格 | 适用场景 |
| :--- | :--- | :--- |
| `dark` *（默认）* | 极客暗黑 + 翠绿青蓝流光 | 暗色博客、技术文档 |
| `light` | 温柔幻彩白昼 + 樱花粉紫渐变 | 亮色主题、个人主页 |
| `sunset` | 落日熔金暖阳 + 琥珀橙红流光 | 叙事博客、暖色调页面 |
| `ocean` | 深海星河 + 电光青蓝渐变 | 作品集、深蓝系界面 |
| `cyberpunk` | 赛博朋克 + 魅紫霓虹青流光 | 游戏站点、电音主题 |

---

## 📖 属性说明

### `<tukuai-audio>`

| 属性 | 别名 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `src` | `string` | `""` | 音频文件地址（必填） |
| `name` | `title` | `string` | `"Unknown Audio"` | 曲目名称 |
| `artist` | `author` | `string` | `""` | 歌手 / 副标题 |
| `cover` | `pic` | `string` | 内置深色 SVG | 封面图片地址 |
| `mode` | — | `string` | `"dark"` | 主题模式：`dark` \| `light` \| `sunset` \| `ocean` \| `cyberpunk` |
| `loop` | — | `boolean` | `false` | 开启单曲循环（存在且值不为 `"false"` 时生效） |

### `<tukuai-player>`

| 属性 | 别名 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `src` | `string` | `""` | 视频文件地址（必填） |
| `title` | — | `string` | `"TuKuai Video"` | 视频标题（将作为截帧下载的文件名前缀） |
| `pic` | `poster` | `string` | `""` | 视频封面图地址 |
| `mode` | — | `string` | `"dark"` | 主题模式：`dark` \| `light` \| `sunset` \| `ocean` \| `cyberpunk` |
| `loop` | — | `boolean` | `false` | 开启循环播放（存在且值不为 `"false"` 时生效） |
| `autoplay` | — | `boolean` | `false` | 尝试自动播放（受浏览器自动播放策略限制） |

---

## ⚠️ 注意事项

- **视频截帧与跨域（CORS）**：`<tukuai-player>` 默认在 `<video>` 上开启了 `crossorigin="anonymous"` 以支持 Canvas 截帧。请确保你的视频存储服务器返回了正确的跨域响应头（`Access-Control-Allow-Origin`），否则浏览器会拦截截帧导出。
- **原生 `title` 提示**：v1.0.0 为了保持极简视觉体验，会在悬停时移除原生 `title` 气泡提示；如果你的宿主页面依赖原生 `title` 提示，请在集成前留意这一点。

---

## 📄 开源协议

基于 [MIT](./LICENSE) 协议开源 © 2026 [GallantTarry (TuKuai)](https://github.com/GallantTarry)