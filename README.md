<div align="center">

# 🎨 TuKuai-UI

**Zero-dependency, glassmorphic Audio & Video Web Components — drop in one script, use anywhere.**

[![Version](https://img.shields.io/badge/version-1.0.0-10b981?style=flat-square)](https://github.com/GallantTarry/TuKuai-UI/releases)
[![License](https://img.shields.io/badge/license-MIT-3b82f6?style=flat-square)](./LICENSE)
[![Dependencies](https://img.shields.io/badge/dependencies-0-8b5cf6?style=flat-square)](#)
[![Web Components](https://img.shields.io/badge/Web%20Components-Native-06b6d4?style=flat-square)](#)

English | [简体中文](./README.zh-CN.md)

[Live Demo](https://gallanttarry.github.io/TuKuai-UI/) · [Quick Start](#-quick-start) · [Themes](#-built-in-themes) · [API Reference](#-attributes-reference)

<br />

<!-- Replace with your theme collage or hero preview image -->
<img src="./assets/preview-banner.png" alt="TuKuai-UI Preview" width="820" />

</div>

---

## ✨ Features

- **All-in-One & Zero Dependencies**: Pure vanilla JavaScript & CSS built on native HTML5 Media and Custom Elements. Auto-injects styles once with duplicate-registration protection.
- **5 Curated Glassmorphism Themes**: Built-in `dark`, `light`, `sunset`, `ocean`, and `cyberpunk` modes powered by CSS variables and frosted `backdrop-filter` effects.
- **`<tukuai-audio>` Audio Player**:
  - Smooth cover play button transition (centered when paused, tucked into the bottom-right corner while playing).
  - Draggable pill progress bar with buffer indicator and glowing thumb.
  - Hover-activated vertical volume slider, mute toggle, and single-track loop button.
- **`<tukuai-player>` Video Player**:
  - Frosted glass outer frame with ambient bottom glow and responsive 16:9 mobile layout.
  - Center glow play button and auto-hiding control bar (fades out after 2.5s of inactivity during playback).
  - One-click **PNG frame screenshot** via HTML5 Canvas, expandable volume bar, and fullscreen support (button or double-click).

---

## 📸 Showcase

<!-- Replace with short 5–8s GIFs demonstrating interactions -->
| Audio Component (`<tukuai-audio>`) | Video Component (`<tukuai-player>`) |
| :---: | :---: |
| ![Audio Demo](./assets/demo-audio.gif) | ![Video Demo](./assets/demo-video.gif) |

---

## 🚀 Quick Start

### 1. Include the Script

Via **jsDelivr CDN** (recommended):

```html
<script src="[https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@1.0.0/dist/tukuai-ui.min.js](https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@1.0.0/dist/tukuai-ui.min.js)"></script>
```

Or self-host `tukuai-ui.min.js`:

```html
<script src="./dist/tukuai-ui.min.js"></script>
```

### 2. Use the Custom Elements

Works directly in plain HTML, Markdown (Docsify / VitePress / Hexo), React, Vue, or any framework that supports Web Components.

**Audio Player:**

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

**Video Player:**

```html
<tukuai-player
  mode="ocean"
  url="[https://example.com/video.mp4](https://example.com/video.mp4)"
  title="Demo Video"
  pic="[https://example.com/poster.jpg](https://example.com/poster.jpg)">
</tukuai-player>
```

---

## 🎨 Built-in Themes

Set the `mode` attribute on either `<tukuai-audio>` or `<tukuai-player>`:

| `mode` | Style Palette | Best For |
| :--- | :--- | :--- |
| `dark` *(default)* | Obsidian glass + emerald-to-blue gradient | Dark blogs, tech docs |
| `light` | Pastel frosted white + sakura pink & violet | Light themes, personal sites |
| `sunset` | Warm espresso glass + amber-to-crimson | Editorial, warm aesthetics |
| `ocean` | Deep navy glass + electric cyan & indigo | Portfolios, clean dark UI |
| `cyberpunk` | Deep violet glass + neon magenta & cyan | Gaming, synthwave themes |

---

## 📖 Attributes Reference

### `<tukuai-audio>`

| Attribute | Alias | Type | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `src` | `string` | `""` | Audio source URL (required) |
| `name` | `title` | `string` | `"Unknown Audio"` | Track title |
| `artist` | `author` | `string` | `""` | Artist or subtitle |
| `cover` | `pic` | `string` | Inline dark SVG | Cover image URL |
| `mode` | — | `string` | `"dark"` | Theme: `dark` \| `light` \| `sunset` \| `ocean` \| `cyberpunk` |
| `loop` | — | `boolean` | `false` | Enable loop playback (any value except `"false"`) |

### `<tukuai-player>`

| Attribute | Alias | Type | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `src` | `string` | `""` | Video source URL (required) |
| `title` | — | `string` | `"TuKuai Video"` | Video title (used as screenshot filename prefix) |
| `pic` | `poster` | `string` | `""` | Video poster image URL |
| `mode` | — | `string` | `"dark"` | Theme: `dark` \| `light` \| `sunset` \| `ocean` \| `cyberpunk` |
| `loop` | — | `boolean` | `false` | Enable loop playback (any value except `"false"`) |
| `autoplay` | — | `boolean` | `false` | Attempt autoplay on load (subject to browser policy) |

---

## ⚠️ Notes

- **Frame Screenshot & CORS**: `<tukuai-player>` sets `crossorigin="anonymous"` on the native `<video>` element to enable Canvas frame capture. Your video host must send proper CORS headers (`Access-Control-Allow-Origin`), otherwise browsers will block frame export.
- **Native Tooltips**: v1.0.0 strips native `title` tooltips on hover to keep the glassmorphic UI clean. If your host page relies on native `title` attributes, keep this in mind when integrating.

---

## 📄 License

[MIT](./LICENSE) © 2026 [GallantTarry (TuKuai)](https://github.com/GallantTarry)