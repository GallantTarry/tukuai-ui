# 🎨 TuKuai-UI (土块 UI)

<p align="center">
  <img src="media/music/Blowin.jpg" width="96" height="96" style="border-radius: 20px; box-shadow: 0 8px 24px rgba(0,0,0,0.3); object-fit: cover;" alt="TuKuai-UI Logo">
</p>

<p align="center">
  <b>极简 · 极致 · 极光 | 专为个人独立站打造的原生影音流光组件库</b>
</p>

<p align="center">
  <a href="https://github.com/GallantTarry/TuKuai-UI/blob/main/LICENSE"><img src="https://img.shields.io/github/license/GallantTarry/TuKuai-UI?color=10b981&style=flat-square" alt="License"></a>
  <a href="https://github.com/GallantTarry/TuKuai-UI/releases"><img src="https://img.shields.io/github/v/release/GallantTarry/TuKuai-UI?color=ec4899&style=flat-square" alt="Release"></a>
  <a href="https://www.jsdelivr.com/package/gh/GallantTarry/TuKuai-UI"><img src="https://data.jsdelivr.com/v1/package/gh/GallantTarry/TuKuai-UI/badge?style=flat-square" alt="jsDelivr"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-blue?style=flat-square" alt="Zero Dependencies">
</p>

---

## 🌟 特性亮点 (Features)

* 🚀 **100% 纯原生架构**：基于 W3C 标准 Web Components（`<tukuai-audio>` 与 `<tukuai-player>`），**零外部第三方依赖**，彻底告别臃肿的 APlayer 和 DPlayer，单个组件压缩后仅 **7~8KB**！
* 🎨 **5 款视频播放器 + 5 款音乐播放器**：全面支持 `dark`（极客暗黑）、`light`（温柔幻彩）、`sunset`（落日熔金）、`ocean`（深海星河）、`cyberpunk`（赛博霓虹），随心切换。
* 🎵 **音频播放器核心交互**：
  * **智能封面按钮**：暂停时居中显眼，播放时带弹性加速度**缩小至 18px 并飞入右下角**，将舞台完整留给专辑画报。
  * **纵向浮动音量槽**：鼠标悬停喇叭图标时，优雅向上浮现纵向极细渐变音量轨，支持实时拖拽调节。
  * **单曲循环与缓冲**：一键开启呼吸流光高亮循环，支持网络缓冲实时显示。
* 🎬 **视频播放器核心交互**：
  * **毛玻璃呼吸光环**：外层微光卡片与底部环境光，悬停浮空。
  * **微光中央大播放钮**：播放时平滑淡出，暂停时平滑回归。
  * **智能闲置隐藏**：播放时鼠标静止 2.5 秒后控制栏自动淡出，画面更沉浸。
  * **📸 一键高清截帧**：内置 Canvas 引擎，点击相机图标瞬间下载当前画面的高清 `.png` 快照。
  * **⛶ 全屏与双击控制**：双击全屏、单击暂停，完美适配移动端与桌面端。

---

## 📦 全局 CDN 引入指南 (免下载 · 即插即用)

任何人都可以直接在 HTML 中引入，**无需下载任何 CSS 或 JS**，由全球顶级 jsDelivr CDN 极速分发：

### 🌟 方式一：【终极推荐】极速单文件一行引入 (All-in-One)
内置全量音频+视频组件及 5 套完整流光主题，**自动内联样式，连 CSS 都不用引**：

```html
<!-- 极速 CDN 单文件全量引入 (推荐直接使用) -->
<script src="https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@main/tukuai-ui.min.js"></script>

<!-- 或按 Release 版本号锁定（生产环境推荐）： -->
<script src="https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@1.0.0/tukuai-ui.min.js"></script>
```

---

### 📦 方式二：模块化按需引入 (Modular Setup)
如果您只想单独使用音频组件或视频组件，也可以按需加载独立轻量包：

```html
<!-- 🎵 仅音频播放器 (TuKuai-Audio 压缩后仅 8KB) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@main/audio/tukuai-audio.min.css">
<script src="https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@main/audio/tukuai-audio.min.js"></script>

<!-- 🎬 仅视频播放器 (TuKuai-Player 压缩后仅 9KB) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@main/player/tukuai-player.min.css">
<script src="https://cdn.jsdelivr.net/gh/GallantTarry/TuKuai-UI@main/player/tukuai-player.min.js"></script>
```

---

## 🎬 5 款视频播放器样式与调用教学 (5 Video Styles)

### 1. 极客暗黑 (Dark Mode - 招牌翠绿蓝极光)
> 最经典的极客黑曜石底色，进度条为翠绿到电光蓝流光。
```html
<tukuai-player
    url="https://example.com/video.mp4"
    title="极客风暴"
    mode="dark">
</tukuai-player>
```

### 2. 温柔幻彩 (Light Mode - 樱花粉紫甜美流光)
> 适合浅色、奶油色博客，樱花粉紫至青空渐变，清新治愈。
```html
<tukuai-player
    url="https://example.com/video.mp4"
    title="樱花漫游"
    mode="light">
</tukuai-player>
```

### 3. 落日熔金 (Sunset Mode - 沙漠晚霞金橙暖光)
> 琥珀深褐底色配熔岩金橘流光，适合秋天、沙漠、纪录片与大片。
```html
<tukuai-player
    url="https://example.com/video.mp4"
    title="落日飞车"
    mode="sunset">
</tukuai-player>
```

### 4. 深海星河 (Ocean Mode - 夜幕深蓝与电光青蓝)
> 浩瀚墨蓝深海氛围，电光青蓝渐变，适合星空、航海与科技大片。
```html
<tukuai-player
    url="https://example.com/video.mp4"
    title="深海探秘"
    mode="ocean">
</tukuai-player>
```

### 5. 赛博朋克 (Cyberpunk Mode - 魅紫电音与荧光高燃)
> 霓虹夜店魅紫底色搭配高饱和荧光紫与亮青流光，适合潮流、游戏与燃剪。
```html
<tukuai-player
    url="https://example.com/video.mp4"
    title="赛博都市 2077"
    mode="cyberpunk">
</tukuai-player>
```

---

## 🎵 5 款音乐播放器样式与调用教学 (5 Audio Styles)

### 1. 落日熔金 (Sunset Mode - 温暖晚霞 · 叙事民谣首选)
> 专为三毛与荷西、沙漠民谣打造的温暖琥珀金光。
```html
<tukuai-audio
    url="https://example.com/music.mp3"
    name="三毛自述与荷西的爱情"
    artist="三毛"
    cover="https://example.com/cover.png"
    mode="sunset"
    loop>
</tukuai-audio>
```

### 2. 极客暗黑 (Dark Mode - 招牌翠绿蓝极光)
> 1:1 传承经典深空流光，黑曜石底色搭配翠绿高光。
```html
<tukuai-audio
    url="https://example.com/music.mp3"
    name="Blowin' in the Wind"
    artist="Bob Dylan"
    cover="https://example.com/cover.jpg"
    mode="dark">
</tukuai-audio>
```

### 3. 温柔幻彩 (Light Mode - 樱花粉紫浅色博客)
> 奶油底色搭配粉紫渐变，适合轻音乐与清新个人主页。
```html
<tukuai-audio
    url="https://example.com/music.mp3"
    name="粉紫恋歌"
    artist="土块"
    cover="https://example.com/cover.jpg"
    mode="light">
</tukuai-audio>
```

### 4. 深海星河 (Ocean Mode - 电光青蓝 · 空灵纯音)
> 空灵星夜青蓝，专为纯音乐与治愈系旋律打造。
```html
<tukuai-audio
    url="https://example.com/music.mp3"
    name="深海孤舟"
    artist="土块"
    cover="https://example.com/cover.jpg"
    mode="ocean">
</tukuai-audio>
```

### 5. 赛博朋克 (Cyberpunk Mode - 魅影紫罗兰 · 电音潮流)
> 魅影紫罗兰流光，适合摇滚、电音与高燃歌曲。
```html
<tukuai-audio
    url="https://example.com/music.mp3"
    name="赛博幻梦"
    artist="土块"
    cover="https://example.com/cover.jpg"
    mode="cyberpunk">
</tukuai-audio>
```

---

## 📋 完整属性参数清单 (API)

### 🎬 `<tukuai-player>` 视频属性表

| 属性名 | 类型 | 默认值 | 详细说明 |
| :--- | :--- | :--- | :--- |
| **`url`** / `src` | `String` | *(必填)* | 视频直链地址（支持 `.mp4`, `.webm`, `.ogg` 等） |
| **`title`** | `String` | `土块视频` | 视频标题（截帧时自动作为文件名保存） |
| **`pic`** / `poster` | `String` | `空` | 视频加载完成前的封面预览图 |
| **`mode`** | `String` | `dark` | 主题模式：`dark` / `light` / `sunset` / `ocean` / `cyberpunk` |
| **`loop`** | `Boolean`| `false` | 是否开启循环播放，声明即开启（如 `<tukuai-player loop>`） |
| **`autoplay`** | `Boolean`| `false` | 是否自动播放（受浏览器静音策略约束） |

### 🎵 `<tukuai-audio>` 音频属性表

| 属性名 | 类型 | 默认值 | 详细说明 |
| :--- | :--- | :--- | :--- |
| **`url`** / `src` | `String` | *(必填)* | 音频文件的直链地址（支持 `.mp3`, `.m4a`, `.ogg`, `.wav` 等） |
| **`name`** / `title` | `String` | `未知音频` | 歌曲名称（粗体展示） |
| **`artist`** / `author`| `String` | `空` | 艺术家 / 歌手姓名 |
| **`cover`** / `pic` | `String` | `默认暗块` | 专辑封面图片的 URL 地址（建议正方形） |
| **`mode`** | `String` | `dark` | 主题模式：`dark` / `light` / `sunset` / `ocean` / `cyberpunk` |
| **`loop`** | `Boolean`| `false` | 是否开启单曲循环，声明即开启（如 `<tukuai-audio loop>`） |

---

## 📂 项目结构 (Directory Structure)

```text
TuKuai-UI/
├── audio/
│   ├── tukuai-audio.css         # 🎵 音频播放器完整样式
│   ├── tukuai-audio.min.css     # 🚀 压缩版样式 (7.9KB)
│   ├── tukuai-audio.js          # 🎵 音频播放器原生脚本
│   └── tukuai-audio.min.js      # 🚀 压缩版脚本 (7.0KB)
├── player/
│   ├── tukuai-player.css        # 🎬 视频播放器完整样式
│   ├── tukuai-player.min.css     # 🚀 压缩版样式 (7.0KB)
│   ├── tukuai-player.js         # 🎬 视频播放器原生脚本
│   └── tukuai-player.min.js     # 🚀 压缩版脚本 (8.7KB)
├── media/                       # 🎬 演示多媒体文件 (音乐、视频、封面)
├── index.html                   # 💻 10 大影音样式全量实机展示馆
├── LICENSE                      # 📄 MIT 开源许可证
└── README.md                    # 📖 本使用说明书
```

---

## 📄 开源许可证 (License)

本项目基于 **[MIT License](LICENSE)** 协议开源。欢迎任何人自由使用、修改或集成于自己的个人/商业项目中，只需保留原作者署名即可。

* Made with ❤️ by **[GallantTarry (土块)](https://github.com/GallantTarry)**
