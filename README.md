# 🎨 TuKuai-UI

English | [简体中文](./README.zh-CN.md)

> **Drop-in glassmorphism Audio & Video Web Components** — single file, zero dependencies, 5 built-in themes.  
> Works seamlessly in plain HTML, Markdown/Docsify blogs, React, Vue, and SSR frameworks.

[![npm version](https://img.shields.io/npm/v/tukuai-ui.svg)](https://www.npmjs.com/package/tukuai-ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](#)

---

## ✨ Highlights

* **Two native Custom Elements**: `<tukuai-audio>` and `<tukuai-player>`, usable anywhere HTML is accepted.
* **5 built-in themes**: `dark` (default), `light`, `sunset`, `ocean`, `neon`.
* **Desktop & touch ready**: Pointer Events support for smooth scrubbing on mouse, trackpad, and mobile screens.
* **Smart video features**: Auto-hiding control bar, frame screenshot download, fullscreen toggle, `muted`/`autoplay`, and automatic CORS fallback.
* **Zero bloat & SSR-safe**: Single script with self-injected CSS, clean lifecycle teardown for SPAs, and safe no-op during server-side rendering.

---

## 🚀 Quick Start

### Option 1: Browser CDN (Zero Build)

```html
<script src="https://cdn.jsdelivr.net/npm/tukuai-ui@1/tukuai-ui.min.js"></script>

<!-- Audio Player -->
<tukuai-audio
  theme="dark"
  url="https://example.com/music.mp3"
  name="For River"
  artist="Kan Gao"
  cover="https://example.com/cover.jpg"
  loop>
</tukuai-audio>

<!-- Video Player -->
<tukuai-player
  theme="neon"
  url="https://example.com/demo.mp4"
  title="Demo Clip"
  pic="https://example.com/poster.jpg">
</tukuai-player>
```

### Option 2: npm (Vite / React / Vue / Next.js)

```bash
npm install tukuai-ui
```

```js
// Registers <tukuai-audio> and <tukuai-player> globally
import 'tukuai-ui';
```

### Option 3: Single-File Copy

Download `tukuai-ui.min.js` from [Releases](https://github.com/GallantTarry/tukuai-ui/releases) and include it with `<script src="./tukuai-ui.min.js"></script>`.

---

## 🎨 Themes

Switch themes with the `theme` attribute (legacy `mode` attribute is also supported):

| Theme | Palette |
| :--- | :--- |
| `dark` *(default)* | Obsidian glass with emerald-to-blue gradient |
| `light` | Pastel frosted glass with pink-violet gradient |
| `sunset` | Warm espresso glass with amber-orange glow |
| `ocean` | Deep navy glass with sky-cyan accents |
| `neon` | Midnight purple glass with magenta-cyan glow |

```html
<tukuai-audio theme="ocean" url="./track.mp3" name="Ocean Waves"></tukuai-audio>
<tukuai-player theme="sunset" url="./clip.mp4" title="Sunset"></tukuai-player>
```

---

## 📚 Attributes Reference

### `<tukuai-audio>`

| Attribute | Alias | Default | Description |
| :--- | :--- | :--- | :--- |
| `url` | `src` | `""` | Audio file URL (`.mp3`, `.wav`, `.flac`, `.ogg`, etc.) |
| `name` | `title` | `"Unknown Audio"` | Track title |
| `artist` | `author` | `""` | Artist or subtitle |
| `cover` | `pic` | Built-in SVG | Square cover artwork URL |
| `theme` | `mode` | `"dark"` | `dark` \| `light` \| `sunset` \| `ocean` \| `neon` |
| `loop` | — | `false` | Enable loop playback (`loop` or `loop="true"`) |

### `<tukuai-player>`

| Attribute | Alias | Default | Description |
| :--- | :--- | :--- | :--- |
| `url` | `src` | `""` | Video file URL (`.mp4`, `.webm`, etc.) |
| `title` | — | `"TuKuai Video"` | Filename prefix used when capturing a video frame |
| `pic` | `poster` | `""` | Poster preview image URL |
| `theme` | `mode` | `"dark"` | `dark` \| `light` \| `sunset` \| `ocean` \| `neon` |
| `loop` | — | `false` | Enable loop playback |
| `autoplay` | — | `false` | Auto-start playback (pair with `muted` for browser policies) |
| `muted` | — | `false` | Start video muted |
| `crossorigin` | — | `"anonymous"` | CORS mode for frame capture; set `"none"` to disable |

> All attributes are reactive—updating them via `element.setAttribute(...)` updates the player live.

---

## 🛠️ Build

```bash
npm run build
```

---

## 📄 License

[MIT](./LICENSE) © TuKuai