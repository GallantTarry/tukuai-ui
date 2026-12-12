/*!
 * 🎨 TuKuai-UI v1.0.1 (Audio & Video Web Components - All in One)
 * Copyright (c) 2026 TuKuai | Author: GallantTarry (TuKuai) | Licensed under the MIT License
 * SPDX-License-Identifier: MIT
 */
(function () {
    // SSR safety guard (Next.js / Nuxt / Astro / VitePress)
    if (typeof window === 'undefined' || typeof document === 'undefined' || typeof customElements === 'undefined') {
        return;
    }

    const DEFAULT_COVER =
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="%23333"><rect width="24" height="24" rx="4"/></svg>';

    const formatTime = (secs) => {
        if (!Number.isFinite(secs) || secs < 0) return '00:00';
        const total = Math.floor(secs);
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60).toString().padStart(2, '0');
        const s = (total % 60).toString().padStart(2, '0');
        return h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`;
    };

    const isEnabledAttr = (el, attr) => el.hasAttribute(attr) && el.getAttribute(attr) !== 'false';

    // 1. Inject global component styles once
    if (!document.getElementById('tukuai-ui-styles')) {
        const style = document.createElement('style');
        style.id = 'tukuai-ui-styles';
        style.textContent = `
      /* ==================== Audio Component (<tukuai-audio>) ==================== */
      tukuai-audio {
        display: block;
        margin: 28px auto;
        max-width: 720px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", "PingFang SC", "Microsoft YaHei", sans-serif;
        user-select: none;
        -webkit-user-select: none;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: optimizeLegibility;
      }

      tukuai-audio,
      tukuai-audio[mode="dark"]:not([theme]),
      tukuai-audio[theme="dark"] {
        --tk-bg: linear-gradient(135deg, rgba(24, 24, 27, 0.78) 0%, rgba(18, 18, 22, 0.88) 100%);
        --tk-border: rgba(16, 185, 129, 0.25);
        --tk-hover-border: rgba(16, 185, 129, 0.45);
        --tk-title: #f4f4f5;
        --tk-artist: #a1a1aa;
        --tk-theme: #10b981;
        --tk-bar-bg: rgba(255, 255, 255, 0.1);
        --tk-loaded: rgba(16, 185, 129, 0.2);
        --tk-played: linear-gradient(90deg, #10b981, #06b6d4, #3b82f6);
        --tk-played-glow: rgba(16, 185, 129, 0.45);
        --tk-thumb: #10b981;
        --tk-glow: rgba(16, 185, 129, 0.14);
        --tk-btn-hover: linear-gradient(135deg, #10b981, #3b82f6);
        --tk-icon: #d4d4d8;
        --tk-icon-hover: #10b981;
        --tk-volume-vertical: linear-gradient(180deg, #3b82f6, #10b981);
      }

      tukuai-audio[mode="light"]:not([theme]),
      tukuai-audio[theme="light"] {
        --tk-bg: linear-gradient(135deg, rgba(255, 245, 250, 0.85) 0%, rgba(243, 238, 255, 0.85) 50%, rgba(240, 253, 250, 0.85) 100%);
        --tk-border: rgba(244, 114, 182, 0.35);
        --tk-hover-border: rgba(236, 72, 153, 0.55);
        --tk-title: #2e1065;
        --tk-artist: #7e6f9a;
        --tk-theme: #ec4899;
        --tk-bar-bg: rgba(236, 72, 153, 0.15);
        --tk-loaded: rgba(167, 139, 250, 0.28);
        --tk-played: linear-gradient(90deg, #ec4899, #8b5cf6, #06b6d4);
        --tk-played-glow: rgba(236, 72, 153, 0.45);
        --tk-thumb: #ec4899;
        --tk-glow: rgba(236, 72, 153, 0.18);
        --tk-btn-hover: linear-gradient(135deg, #ec4899, #8b5cf6, #06b6d4);
        --tk-icon: #6d597a;
        --tk-icon-hover: #ec4899;
        --tk-volume-vertical: linear-gradient(180deg, #ec4899, #8b5cf6);
      }

      tukuai-audio[mode="sunset"]:not([theme]),
      tukuai-audio[theme="sunset"] {
        --tk-bg: linear-gradient(135deg, rgba(34, 23, 16, 0.88) 0%, rgba(24, 16, 12, 0.94) 100%);
        --tk-border: rgba(245, 158, 11, 0.3);
        --tk-hover-border: rgba(245, 158, 11, 0.55);
        --tk-title: #fef3c7;
        --tk-artist: #d97706;
        --tk-theme: #f59e0b;
        --tk-bar-bg: rgba(245, 158, 11, 0.15);
        --tk-loaded: rgba(245, 158, 11, 0.25);
        --tk-played: linear-gradient(90deg, #f59e0b, #ea580c, #e11d48);
        --tk-played-glow: rgba(245, 158, 11, 0.45);
        --tk-thumb: #f59e0b;
        --tk-glow: rgba(245, 158, 11, 0.18);
        --tk-btn-hover: linear-gradient(135deg, #f59e0b, #ea580c);
        --tk-icon: #fde68a;
        --tk-icon-hover: #f59e0b;
        --tk-volume-vertical: linear-gradient(180deg, #ea580c, #f59e0b);
      }

      tukuai-audio[mode="ocean"]:not([theme]),
      tukuai-audio[theme="ocean"] {
        --tk-bg: linear-gradient(135deg, rgba(14, 25, 42, 0.88) 0%, rgba(9, 16, 28, 0.94) 100%);
        --tk-border: rgba(56, 189, 248, 0.3);
        --tk-hover-border: rgba(56, 189, 248, 0.55);
        --tk-title: #f0f9ff;
        --tk-artist: #7dd3fc;
        --tk-theme: #0284c7;
        --tk-bar-bg: rgba(56, 189, 248, 0.15);
        --tk-loaded: rgba(56, 189, 248, 0.25);
        --tk-played: linear-gradient(90deg, #38bdf8, #0ea5e9, #6366f1);
        --tk-played-glow: rgba(56, 189, 248, 0.45);
        --tk-thumb: #0284c7;
        --tk-glow: rgba(2, 132, 199, 0.18);
        --tk-btn-hover: linear-gradient(135deg, #38bdf8, #0ea5e9);
        --tk-icon: #bae6fd;
        --tk-icon-hover: #38bdf8;
        --tk-volume-vertical: linear-gradient(180deg, #38bdf8, #0284c7);
      }

      tukuai-audio[mode="neon"]:not([theme]),
      tukuai-audio[theme="neon"] {
        --tk-bg: linear-gradient(135deg, rgba(28, 12, 44, 0.9) 0%, rgba(16, 6, 26, 0.95) 100%);
        --tk-border: rgba(217, 70, 239, 0.35);
        --tk-hover-border: rgba(217, 70, 239, 0.6);
        --tk-title: #fdf4ff;
        --tk-artist: #f0abfc;
        --tk-theme: #d946ef;
        --tk-bar-bg: rgba(217, 70, 239, 0.18);
        --tk-loaded: rgba(217, 70, 239, 0.28);
        --tk-played: linear-gradient(90deg, #d946ef, #8b5cf6, #06b6d4);
        --tk-played-glow: rgba(217, 70, 239, 0.45);
        --tk-thumb: #d946ef;
        --tk-glow: rgba(217, 70, 239, 0.22);
        --tk-btn-hover: linear-gradient(135deg, #d946ef, #8b5cf6);
        --tk-icon: #f5d0fe;
        --tk-icon-hover: #d946ef;
        --tk-volume-vertical: linear-gradient(180deg, #8b5cf6, #d946ef);
      }

      .tk-player {
        position: relative;
        background: var(--tk-bg);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        border: 1px solid var(--tk-border);
        border-radius: 18px;
        padding: 4px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55), 0 0 20px var(--tk-glow), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        transition: transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.35s ease, box-shadow 0.35s ease;
        display: flex;
        align-items: center;
      }

      .tk-player:hover {
        transform: translateY(-2px);
        border-color: var(--tk-hover-border);
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65), 0 0 28px var(--tk-glow), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      }

      .tk-pic-box {
        position: relative;
        width: 70px;
        height: 70px;
        margin: 10px 12px;
        border-radius: 14px;
        flex-shrink: 0;
        overflow: hidden;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        cursor: pointer;
        transition: transform 0.35s ease, box-shadow 0.35s ease;
      }

      .tk-player:hover .tk-pic-box {
        transform: scale(1.03);
      }

      tukuai-audio .tk-pic {
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
        border: 0;
        max-width: none;
        object-fit: cover;
        display: block;
      }

      .tk-play-btn {
        position: absolute;
        box-sizing: border-box !important;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.9);
        background: rgba(9, 9, 11, 0.55);
        background-origin: border-box !important;
        background-clip: border-box !important;
        background-repeat: no-repeat !important;
        background-size: 100% 100% !important;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #ffffff;
        padding: 0;
        outline: none;
        opacity: 0.9;
        transition: top 0.32s cubic-bezier(0.34, 1.56, 0.64, 1),
          left 0.32s cubic-bezier(0.34, 1.56, 0.64, 1),
          width 0.32s ease,
          height 0.32s ease,
          transform 0.25s ease,
          background 0.25s ease,
          border-color 0.25s ease,
          box-shadow 0.25s ease;
      }

      .tk-play-btn:focus-visible,
      .tk-btn-icon:focus-visible {
        outline: 2px solid var(--tk-theme);
        outline-offset: 2px;
      }

      .tk-pic-box.paused .tk-play-btn {
        top: 20px;
        left: 20px;
        width: 30px;
        height: 30px;
        transform: scale(1);
      }

      .tk-pic-box.paused:hover .tk-play-btn {
        opacity: 1;
        background: var(--tk-btn-hover);
        background-origin: border-box !important;
        background-clip: border-box !important;
        background-repeat: no-repeat !important;
        background-size: 100% 100% !important;
        border: 1.5px solid rgba(255, 255, 255, 0.95);
        transform: scale(1.15);
        box-shadow: 0 0 16px var(--tk-theme);
      }

      .tk-pic-box.playing .tk-play-btn {
        top: 44px;
        left: 44px;
        width: 20px;
        height: 20px;
        border-width: 1.2px;
        transform: scale(1);
      }

      .tk-pic-box.playing:hover .tk-play-btn {
        opacity: 1;
        background: var(--tk-btn-hover);
        background-origin: border-box !important;
        background-clip: border-box !important;
        background-repeat: no-repeat !important;
        background-size: 100% 100% !important;
        border: 1.2px solid rgba(255, 255, 255, 0.95);
        transform: scale(1.15);
        box-shadow: 0 0 12px var(--tk-theme);
      }

      .tk-play-btn svg {
        fill: currentColor;
        display: block;
        flex-shrink: 0;
        transition: all 0.2s ease;
        overflow: visible;
      }

      .tk-pic-box.paused .tk-play-btn svg {
        width: 15px;
        height: 15px;
        margin-left: 1px;
      }

      .tk-pic-box.playing .tk-play-btn svg {
        width: 10px;
        height: 10px;
        margin: 0;
      }

      .tk-info {
        flex: 1;
        height: auto;
        padding: 8px 18px 8px 4px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 12px;
        min-width: 0;
      }

      .tk-music-meta {
        display: block;
        line-height: 1.3;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .tk-title {
        color: var(--tk-title);
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 0.4px;
      }

      .tk-artist {
        color: var(--tk-artist);
        font-size: 13px;
        margin-left: 6px;
      }

      .tk-controller {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .tk-bar-wrap {
        flex: 1;
        height: 18px;
        display: flex;
        align-items: center;
        cursor: pointer;
        position: relative;
        touch-action: none;
      }

      .tk-bar {
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--tk-bar-bg);
        position: relative;
        overflow: visible;
      }

      .tk-loaded {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: var(--tk-loaded);
        transition: width 0.2s ease;
      }

      .tk-played {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: var(--tk-played);
        box-shadow: 0 0 10px var(--tk-played-glow);
        z-index: 2;
      }

      .tk-thumb {
        width: 14px;
        height: 14px;
        background: var(--tk-thumb);
        border: 2px solid #ffffff;
        border-radius: 50%;
        box-shadow: 0 0 10px var(--tk-theme);
        position: absolute;
        right: -7px;
        top: 50%;
        transform: translateY(-50%);
        transition: transform 0.2s ease;
        cursor: pointer;
      }

      .tk-bar-wrap:hover .tk-thumb,
      .tk-bar-wrap.dragging .tk-thumb {
        transform: translateY(-50%) scale(1.25);
      }

      .tk-time {
        color: var(--tk-artist);
        font-size: 12px;
        font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", "Cascadia Mono", Menlo, Consolas, monospace;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .tk-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .tk-btn-icon {
        background: transparent;
        border: none;
        outline: none;
        cursor: pointer;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tk-icon);
        opacity: 0.75;
        transition: all 0.2s ease;
      }

      .tk-btn-icon svg {
        width: 17px;
        height: 17px;
        fill: currentColor;
        transition: fill 0.2s ease, transform 0.2s ease;
      }

      .tk-btn-icon:hover {
        opacity: 1;
        transform: scale(1.12);
        color: var(--tk-icon-hover);
      }

      .tk-loop-btn.active {
        opacity: 1;
        color: var(--tk-theme);
        filter: drop-shadow(0 0 6px var(--tk-theme));
      }

      .tk-volume-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 4px 6px;
      }

      .tk-volume-bar-wrap {
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        width: 32px;
        height: 0;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
        transition: height 0.22s ease-in-out, opacity 0.22s ease-in-out;
        z-index: 100;
        display: flex;
        justify-content: center;
        align-items: flex-end;
        padding-bottom: 8px;
        box-sizing: content-box;
        touch-action: none;
      }

      .tk-volume-wrap:hover .tk-volume-bar-wrap,
      .tk-volume-bar-wrap.active {
        height: 52px;
        opacity: 1;
        pointer-events: auto;
      }

      .tk-volume-bar {
        position: relative;
        width: 6px;
        height: 44px;
        border-radius: 999px;
        background: var(--tk-bar-bg);
        overflow: hidden;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        touch-action: none;
      }

      .tk-volume-fill {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 80%;
        border-radius: 999px;
        background: var(--tk-volume-vertical);
        transition: height 0.08s ease;
      }

      /* ==================== Video Component (<tukuai-player>) ==================== */
      tukuai-player {
        display: block;
        margin: 2.5rem auto;
        max-width: 860px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", "PingFang SC", "Microsoft YaHei", sans-serif;
        user-select: none;
        -webkit-user-select: none;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: optimizeLegibility;
      }

      tukuai-player,
      tukuai-player[mode="dark"]:not([theme]),
      tukuai-player[theme="dark"] {
        --tk-v-wrap-bg: linear-gradient(135deg, rgba(24, 24, 27, 0.78) 0%, rgba(15, 20, 30, 0.88) 100%);
        --tk-v-wrap-border: rgba(16, 185, 129, 0.28);
        --tk-v-wrap-hover: rgba(16, 185, 129, 0.5);
        --tk-v-glow: linear-gradient(90deg, #10b981, #06b6d4, #3b82f6);
        --tk-v-theme: #10b981;
        --tk-v-played: linear-gradient(90deg, #10b981, #06b6d4, #3b82f6);
        --tk-v-played-glow: rgba(16, 185, 129, 0.45);
        --tk-v-loaded: rgba(16, 185, 129, 0.25);
        --tk-v-thumb: #10b981;
        --tk-v-thumb-shadow: rgba(16, 185, 129, 0.9);
      }

      tukuai-player[mode="light"]:not([theme]),
      tukuai-player[theme="light"] {
        --tk-v-wrap-bg: linear-gradient(135deg, rgba(255, 245, 250, 0.88) 0%, rgba(243, 238, 255, 0.88) 50%, rgba(240, 253, 250, 0.88) 100%);
        --tk-v-wrap-border: rgba(244, 114, 182, 0.38);
        --tk-v-wrap-hover: rgba(236, 72, 153, 0.65);
        --tk-v-glow: linear-gradient(90deg, #ec4899, #8b5cf6, #06b6d4);
        --tk-v-theme: #ec4899;
        --tk-v-played: linear-gradient(90deg, #ec4899, #8b5cf6, #06b6d4);
        --tk-v-played-glow: rgba(236, 72, 153, 0.45);
        --tk-v-loaded: rgba(167, 139, 250, 0.3);
        --tk-v-thumb: #ec4899;
        --tk-v-thumb-shadow: rgba(236, 72, 153, 0.85);
      }

      tukuai-player[mode="sunset"]:not([theme]),
      tukuai-player[theme="sunset"] {
        --tk-v-wrap-bg: linear-gradient(135deg, rgba(34, 23, 16, 0.88) 0%, rgba(24, 16, 12, 0.94) 100%);
        --tk-v-wrap-border: rgba(245, 158, 11, 0.35);
        --tk-v-wrap-hover: rgba(245, 158, 11, 0.65);
        --tk-v-glow: linear-gradient(90deg, #f59e0b, #ea580c, #e11d48);
        --tk-v-theme: #f59e0b;
        --tk-v-played: linear-gradient(90deg, #f59e0b, #ea580c, #e11d48);
        --tk-v-played-glow: rgba(245, 158, 11, 0.45);
        --tk-v-loaded: rgba(245, 158, 11, 0.3);
        --tk-v-thumb: #f59e0b;
        --tk-v-thumb-shadow: rgba(245, 158, 11, 0.85);
      }

      tukuai-player[mode="ocean"]:not([theme]),
      tukuai-player[theme="ocean"] {
        --tk-v-wrap-bg: linear-gradient(135deg, rgba(14, 25, 42, 0.88) 0%, rgba(9, 16, 28, 0.94) 100%);
        --tk-v-wrap-border: rgba(56, 189, 248, 0.35);
        --tk-v-wrap-hover: rgba(56, 189, 248, 0.65);
        --tk-v-glow: linear-gradient(90deg, #38bdf8, #0ea5e9, #6366f1);
        --tk-v-theme: #0284c7;
        --tk-v-played: linear-gradient(90deg, #38bdf8, #0ea5e9, #6366f1);
        --tk-v-played-glow: rgba(56, 189, 248, 0.45);
        --tk-v-loaded: rgba(56, 189, 248, 0.3);
        --tk-v-thumb: #0284c7;
        --tk-v-thumb-shadow: rgba(2, 132, 199, 0.85);
      }

      tukuai-player[mode="neon"]:not([theme]),
      tukuai-player[theme="neon"] {
        --tk-v-wrap-bg: linear-gradient(135deg, rgba(28, 12, 44, 0.9) 0%, rgba(16, 6, 26, 0.95) 100%);
        --tk-v-wrap-border: rgba(217, 70, 239, 0.4);
        --tk-v-wrap-hover: rgba(217, 70, 239, 0.7);
        --tk-v-glow: linear-gradient(90deg, #d946ef, #8b5cf6, #06b6d4);
        --tk-v-theme: #d946ef;
        --tk-v-played: linear-gradient(90deg, #d946ef, #8b5cf6, #06b6d4);
        --tk-v-played-glow: rgba(217, 70, 239, 0.45);
        --tk-v-loaded: rgba(217, 70, 239, 0.32);
        --tk-v-thumb: #d946ef;
        --tk-v-thumb-shadow: rgba(217, 70, 239, 0.85);
      }

      .tk-video-wrapper {
        position: relative;
        padding: 12px;
        border-radius: 24px;
        background: var(--tk-v-wrap-bg);
        backdrop-filter: blur(24px) saturate(160%);
        -webkit-backdrop-filter: blur(24px) saturate(160%);
        border: 1px solid var(--tk-v-wrap-border);
        border-top: 1px solid rgba(255, 255, 255, 0.22);
        box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        transition: transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.35s ease, box-shadow 0.35s ease;
      }

      .tk-video-wrapper:hover {
        transform: translateY(-4px);
        border-color: var(--tk-v-wrap-hover);
        box-shadow: 0 35px 65px -15px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.14);
      }

      .tk-video-glow {
        position: absolute;
        bottom: -15px;
        left: 10%;
        right: 10%;
        height: 30px;
        background: var(--tk-v-glow);
        filter: blur(48px);
        opacity: 0.38;
        z-index: 1;
        pointer-events: none;
        transition: all 0.35s ease;
      }

      .tk-video-wrapper:hover .tk-video-glow {
        opacity: 0.58;
        filter: blur(55px);
      }

      .tk-video-core {
        position: relative;
        border-radius: 16px;
        overflow: hidden;
        background-color: #000000;
        z-index: 10;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
        aspect-ratio: 16 / 9;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      tukuai-player .tk-video {
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
        border: 0;
        max-width: none;
        object-fit: contain;
        display: block;
        background: #000;
      }

      .tk-big-play {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(1);
        width: 64px;
        height: 64px;
        padding: 0;
        outline: none;
        box-sizing: border-box !important;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.9);
        background: rgba(18, 18, 22, 0.6);
        background-origin: border-box !important;
        background-clip: border-box !important;
        background-repeat: no-repeat !important;
        background-size: 100% 100% !important;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px var(--tk-v-theme);
        transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1),
          opacity 0.25s ease,
          background 0.25s ease,
          border-color 0.25s ease,
          box-shadow 0.25s ease;
        z-index: 20;
        opacity: 1;
        pointer-events: auto;
      }

      .tk-big-play:focus-visible,
      .tk-v-btn:focus-visible {
        outline: 2px solid var(--tk-v-theme);
        outline-offset: 2px;
      }

      .tk-big-play:hover {
        transform: translate(-50%, -50%) scale(1.15);
        background: var(--tk-v-played);
        background-origin: border-box !important;
        background-clip: border-box !important;
        background-repeat: no-repeat !important;
        background-size: 100% 100% !important;
        border: 2px solid rgba(255, 255, 255, 0.95);
        box-shadow: 0 0 30px var(--tk-v-theme);
      }

      .tk-big-play svg {
        width: 26px;
        height: 26px;
        fill: currentColor;
        margin-left: 2px;
        display: block;
      }

      .tk-video-core.playing .tk-big-play {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.7);
        pointer-events: none;
      }

      .tk-v-controls {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 54px;
        background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.85) 100%);
        display: flex;
        align-items: center;
        padding: 0 16px;
        gap: 12px;
        z-index: 30;
        opacity: 1;
        transition: opacity 0.3s ease, transform 0.3s ease;
        cursor: default;
      }

      .tk-video-core.playing.idle .tk-v-controls {
        opacity: 0;
        pointer-events: none;
        transform: translateY(6px);
      }

      .tk-v-btn {
        background: transparent;
        border: none;
        outline: none;
        color: rgba(255, 255, 255, 0.85);
        cursor: pointer;
        padding: 6px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }

      .tk-v-btn:hover {
        color: var(--tk-v-theme);
        transform: scale(1.15);
      }

      .tk-v-btn svg {
        width: 20px;
        height: 20px;
        fill: currentColor;
      }

      .tk-v-play-btn .icon-v-play {
        margin-left: 1px;
      }

      .tk-v-bar-wrap {
        flex: 1;
        height: 20px;
        display: flex;
        align-items: center;
        cursor: pointer;
        position: relative;
        touch-action: none;
      }

      .tk-v-bar {
        width: 100%;
        height: 5px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.2);
        position: relative;
        overflow: visible;
        transition: height 0.15s ease;
      }

      .tk-v-bar-wrap:hover .tk-v-bar,
      .tk-v-bar-wrap.dragging .tk-v-bar {
        height: 7px;
      }

      .tk-v-loaded {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: var(--tk-v-loaded);
        transition: width 0.2s ease;
      }

      .tk-v-played {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: var(--tk-v-played);
        box-shadow: 0 0 10px var(--tk-v-played-glow);
        z-index: 2;
      }

      .tk-v-thumb {
        width: 13px;
        height: 13px;
        background: var(--tk-v-thumb);
        border: 2px solid #ffffff;
        border-radius: 50%;
        box-shadow: 0 0 10px var(--tk-v-thumb-shadow);
        position: absolute;
        right: -6px;
        top: 50%;
        transform: translateY(-50%) scale(0.85);
        transition: transform 0.2s ease;
        cursor: pointer;
      }

      .tk-v-bar-wrap:hover .tk-v-thumb,
      .tk-v-bar-wrap.dragging .tk-v-thumb {
        transform: translateY(-50%) scale(1.2);
      }

      .tk-v-time {
        color: #d4d4d8;
        font-size: 13px;
        font-family: ui-monospace, SFMono-Regular, "JetBrains Mono", "Cascadia Mono", Menlo, Consolas, monospace;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .tk-v-vol-wrap {
        display: flex;
        align-items: center;
        position: relative;
      }

      .tk-v-vol-slider {
        width: 0;
        opacity: 0;
        height: 14px;
        overflow: hidden;
        display: flex;
        align-items: center;
        cursor: pointer;
        touch-action: none;
        transition: width 0.25s ease, opacity 0.25s ease;
      }

      .tk-v-vol-wrap:hover .tk-v-vol-slider,
      .tk-v-vol-wrap.active .tk-v-vol-slider {
        width: 50px;
        opacity: 1;
        margin-left: 6px;
        margin-right: 4px;
      }

      .tk-v-vol-bar {
        width: 100%;
        height: 4px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.2);
        position: relative;
      }

      .tk-v-vol-fill {
        height: 100%;
        width: 80%;
        border-radius: 999px;
        background: var(--tk-v-played);
      }

      .tk-video-core:fullscreen,
      .tk-video-core:-webkit-full-screen {
        border-radius: 0;
        max-width: none;
        aspect-ratio: auto;
        width: 100vw;
        height: 100vh;
      }

      @media screen and (max-width: 768px) {
        .tk-video-wrapper {
          padding: 6px;
          border-radius: 18px;
          margin: 1.5rem 0;
        }

        .tk-video-wrapper:hover {
          transform: none;
        }

        .tk-video-core {
          border-radius: 14px;
        }

        .tk-video-glow {
          bottom: -10px;
          height: 20px;
          filter: blur(32px);
        }

        .tk-v-controls {
          padding: 0 10px;
          gap: 8px;
        }
      }

      @media screen and (max-width: 480px) {
        .tk-pic-box {
          width: 56px;
          height: 56px;
          margin: 8px 10px;
          border-radius: 12px;
        }

        .tk-pic-box.paused .tk-play-btn {
          top: 14px;
          left: 14px;
          width: 28px;
          height: 28px;
        }

        .tk-pic-box.playing .tk-play-btn {
          top: 32px;
          left: 32px;
          width: 20px;
          height: 20px;
        }

        .tk-info {
          padding: 6px 12px 6px 2px;
          gap: 8px;
        }

        .tk-title {
          font-size: 14px;
        }

        .tk-controller {
          gap: 6px;
        }

        .tk-time {
          font-size: 11px;
        }

        .tk-actions {
          gap: 4px;
        }
      }
    `;
        document.head.appendChild(style);
    }

    // 2. Audio Player Web Component (<tukuai-audio>)
    class TukuaiAudioComponent extends HTMLElement {
        static get observedAttributes() {
            return ['theme', 'mode', 'url', 'src', 'name', 'title', 'artist', 'author', 'cover', 'pic', 'loop'];
        }

        attributeChangedCallback(attr, oldVal, newVal) {
            if (oldVal === newVal) return;

            if (attr === 'title') {
                if (newVal !== null) {
                    this._titleAttr = newVal;
                    this.removeAttribute('title');
                    if (this._els && !this.hasAttribute('name')) {
                        const label = newVal || 'Unknown Audio';
                        this._els.title.textContent = label;
                        this._els.pic.alt = label;
                    }
                }
                return;
            }

            if (!this._els) return;
            const { audio, title, artist, pic, loopBtn, playedBar, loadedBar, timeLabel } = this._els;

            if (attr === 'url' || attr === 'src') {
                const nextUrl = this.getAttribute('url') || this.getAttribute('src') || '';
                audio.pause();
                playedBar.style.width = '0%';
                loadedBar.style.width = '0%';
                timeLabel.textContent = '00:00 / 00:00';
                if (nextUrl) {
                    audio.src = nextUrl;
                } else {
                    audio.removeAttribute('src');
                    audio.load();
                }
            } else if (attr === 'name') {
                const label = this.getAttribute('name') || this._titleAttr || 'Unknown Audio';
                title.textContent = label;
                pic.alt = label;
            } else if (attr === 'artist' || attr === 'author') {
                artist.textContent = this.getAttribute('artist') || this.getAttribute('author') || '';
            } else if (attr === 'cover' || attr === 'pic') {
                pic.src = this.getAttribute('cover') || this.getAttribute('pic') || DEFAULT_COVER;
            } else if (attr === 'loop') {
                const loopOn = isEnabledAttr(this, 'loop');
                audio.loop = loopOn;
                loopBtn.classList.toggle('active', loopOn);
            }
        }

        connectedCallback() {
            this._cleanup();

            const rawTitle = this.getAttribute('title');
            if (rawTitle !== null) {
                this._titleAttr = rawTitle;
                this.removeAttribute('title');
            }

            const url = this.getAttribute('url') || this.getAttribute('src') || '';
            const name = this.getAttribute('name') || this._titleAttr || 'Unknown Audio';
            const artist = this.getAttribute('artist') || this.getAttribute('author') || '';
            const cover = this.getAttribute('cover') || this.getAttribute('pic') || DEFAULT_COVER;
            const isLoop = isEnabledAttr(this, 'loop');

            this.innerHTML = `
        <div class="tk-player">
          <div class="tk-pic-box paused">
            <img class="tk-pic" alt="">
            <button type="button" class="tk-play-btn" aria-label="Play or pause">
              <svg class="icon-play" viewBox="0 0 24 24">
                <path d="M5.5 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z"/>
              </svg>
              <svg class="icon-pause" style="display:none;" viewBox="0 0 24 24">
                <path d="M5 5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5zm9 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V5z"/>
              </svg>
            </button>
          </div>
          <div class="tk-info">
            <div class="tk-music-meta">
              <span class="tk-title"></span>
              <span class="tk-artist"></span>
            </div>
            <div class="tk-controller">
              <div class="tk-bar-wrap">
                <div class="tk-bar">
                  <div class="tk-loaded"></div>
                  <div class="tk-played">
                    <div class="tk-thumb"></div>
                  </div>
                </div>
              </div>
              <span class="tk-time">00:00 / 00:00</span>
              <div class="tk-actions">
                <div class="tk-volume-wrap">
                  <div class="tk-volume-bar-wrap">
                    <div class="tk-volume-bar">
                      <div class="tk-volume-fill"></div>
                    </div>
                  </div>
                  <button type="button" class="tk-btn-icon tk-volume-btn" aria-label="Toggle mute">
                    <svg class="icon-vol-up" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                    </svg>
                    <svg class="icon-vol-mute" style="display:none;" viewBox="0 0 24 24">
                      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                    </svg>
                  </button>
                </div>
                <button type="button" class="tk-btn-icon tk-loop-btn" aria-label="Toggle loop">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <audio preload="metadata"></audio>
        </div>
      `;

            const audio = this.querySelector('audio');
            const pic = this.querySelector('.tk-pic');
            const titleEl = this.querySelector('.tk-title');
            const artistEl = this.querySelector('.tk-artist');
            const loopBtn = this.querySelector('.tk-loop-btn');
            const playedBar = this.querySelector('.tk-played');
            const loadedBar = this.querySelector('.tk-loaded');
            const timeLabel = this.querySelector('.tk-time');

            titleEl.textContent = name;
            artistEl.textContent = artist;
            pic.alt = name;
            audio.loop = isLoop;
            loopBtn.classList.toggle('active', isLoop);

            this._els = { audio, pic, title: titleEl, artist: artistEl, loopBtn, playedBar, loadedBar, timeLabel };
            this._initAudioLogic();

            pic.src = cover;
            if (url) audio.src = url;
        }

        _initAudioLogic() {
            const ac = new AbortController();
            this._ac = ac;
            const { signal } = ac;

            const { audio, pic, playedBar, loadedBar, timeLabel, loopBtn } = this._els;
            const picBox = this.querySelector('.tk-pic-box');
            const iconPlay = this.querySelector('.icon-play');
            const iconPause = this.querySelector('.icon-pause');
            const barWrap = this.querySelector('.tk-bar-wrap');
            const volumeBtn = this.querySelector('.tk-volume-btn');
            const iconVolUp = this.querySelector('.icon-vol-up');
            const iconVolMute = this.querySelector('.icon-vol-mute');
            const volumeBarWrap = this.querySelector('.tk-volume-bar-wrap');
            const volumeBar = this.querySelector('.tk-volume-bar');
            const volumeFill = this.querySelector('.tk-volume-fill');

            pic.addEventListener(
                'error',
                () => {
                    if (pic.src !== DEFAULT_COVER) pic.src = DEFAULT_COVER;
                },
                { signal }
            );

            let lastVolume = 0.8;
            audio.volume = lastVolume;
            volumeFill.style.height = lastVolume * 100 + '%';

            const syncTimeUI = (current, duration) => {
                const pct = duration > 0 ? Math.max(0, Math.min(current / duration, 1)) : 0;
                playedBar.style.width = pct * 100 + '%';
                timeLabel.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
            };

            const togglePlay = () => {
                if (audio.paused) {
                    audio.play().catch(() => {});
                } else {
                    audio.pause();
                }
            };

            picBox.addEventListener('click', togglePlay, { signal });

            audio.addEventListener(
                'play',
                () => {
                    picBox.classList.remove('paused');
                    picBox.classList.add('playing');
                    iconPlay.style.display = 'none';
                    iconPause.style.display = 'block';
                },
                { signal }
            );

            audio.addEventListener(
                'pause',
                () => {
                    picBox.classList.remove('playing');
                    picBox.classList.add('paused');
                    iconPlay.style.display = 'block';
                    iconPause.style.display = 'none';
                },
                { signal }
            );

            const syncDuration = () => {
                if (Number.isFinite(audio.duration) && audio.duration > 0) {
                    syncTimeUI(audio.currentTime, audio.duration);
                }
            };
            audio.addEventListener('loadedmetadata', syncDuration, { signal });
            audio.addEventListener('durationchange', syncDuration, { signal });
            if (audio.readyState >= 1) syncDuration();

            audio.addEventListener(
                'progress',
                () => {
                    if (audio.buffered.length > 0 && Number.isFinite(audio.duration) && audio.duration > 0) {
                        const bufferedEnd = audio.buffered.end(audio.buffered.length - 1);
                        loadedBar.style.width = Math.min((bufferedEnd / audio.duration) * 100, 100) + '%';
                    }
                },
                { signal }
            );

            let isDraggingProgress = false;
            let dragPct = null;

            audio.addEventListener(
                'timeupdate',
                () => {
                    if (isDraggingProgress || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
                    syncTimeUI(audio.currentTime, audio.duration);
                },
                { signal }
            );

            audio.addEventListener(
                'ended',
                () => {
                    if (!audio.loop) {
                        syncTimeUI(0, audio.duration || 0);
                        picBox.classList.remove('playing');
                        picBox.classList.add('paused');
                        iconPlay.style.display = 'block';
                        iconPause.style.display = 'none';
                    }
                },
                { signal }
            );

            const calcProgressPct = (e) => {
                const rect = barWrap.getBoundingClientRect();
                if (rect.width <= 0) return 0;
                return Math.max(0, Math.min((e.clientX - rect.left) / rect.width, 1));
            };

            barWrap.addEventListener(
                'pointerdown',
                (e) => {
                    if (e.pointerType === 'mouse' && e.button !== 0) return;
                    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
                    e.preventDefault();
                    isDraggingProgress = true;
                    barWrap.classList.add('dragging');
                    dragPct = calcProgressPct(e);
                    syncTimeUI(dragPct * audio.duration, audio.duration);
                },
                { signal }
            );

            const updateVolumeUI = (vol) => {
                volumeFill.style.height = vol * 100 + '%';
                if (vol <= 0 || audio.muted) {
                    iconVolUp.style.display = 'none';
                    iconVolMute.style.display = 'block';
                } else {
                    iconVolUp.style.display = 'block';
                    iconVolMute.style.display = 'none';
                }
            };

            volumeBtn.addEventListener(
                'click',
                (e) => {
                    e.stopPropagation();
                    if (audio.muted || audio.volume === 0) {
                        audio.muted = false;
                        audio.volume = lastVolume > 0 ? lastVolume : 0.8;
                        updateVolumeUI(audio.volume);
                    } else {
                        lastVolume = audio.volume;
                        audio.muted = true;
                        updateVolumeUI(0);
                    }
                },
                { signal }
            );

            let isDraggingVolume = false;
            const setVolume = (e) => {
                const rect = volumeBar.getBoundingClientRect();
                if (rect.height <= 0) return;
                const vol = Math.max(0, Math.min((rect.bottom - e.clientY) / rect.height, 1));
                audio.muted = false;
                audio.volume = vol;
                lastVolume = vol;
                updateVolumeUI(vol);
            };

            const onVolStart = (e) => {
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                e.stopPropagation();
                e.preventDefault();
                isDraggingVolume = true;
                volumeBarWrap.classList.add('active');
                setVolume(e);
            };

            volumeBar.addEventListener('pointerdown', onVolStart, { signal });
            volumeBarWrap.addEventListener('pointerdown', onVolStart, { signal });

            window.addEventListener(
                'pointermove',
                (e) => {
                    if (isDraggingProgress && Number.isFinite(audio.duration) && audio.duration > 0) {
                        dragPct = calcProgressPct(e);
                        syncTimeUI(dragPct * audio.duration, audio.duration);
                    }
                    if (isDraggingVolume) setVolume(e);
                },
                { signal }
            );

            const endDrag = (commit) => {
                if (isDraggingProgress) {
                    isDraggingProgress = false;
                    barWrap.classList.remove('dragging');
                    if (commit && dragPct !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
                        audio.currentTime = dragPct * audio.duration;
                    } else if (Number.isFinite(audio.duration) && audio.duration > 0) {
                        syncTimeUI(audio.currentTime, audio.duration);
                    }
                    dragPct = null;
                }
                if (isDraggingVolume) {
                    isDraggingVolume = false;
                    volumeBarWrap.classList.remove('active');
                }
            };

            window.addEventListener('pointerup', () => endDrag(true), { signal });
            window.addEventListener('pointercancel', () => endDrag(false), { signal });

            loopBtn.addEventListener(
                'click',
                (e) => {
                    e.stopPropagation();
                    audio.loop = !audio.loop;
                    loopBtn.classList.toggle('active', audio.loop);
                },
                { signal }
            );
        }

        _cleanup() {
            if (this._ac) {
                this._ac.abort();
                this._ac = null;
            }
            const audio = this.querySelector('audio');
            if (audio) {
                audio.pause();
                audio.removeAttribute('src');
                audio.load();
            }
            this._els = null;
        }

        disconnectedCallback() {
            this._cleanup();
        }
    }

    if (!customElements.get('tukuai-audio')) {
        customElements.define('tukuai-audio', TukuaiAudioComponent);
    }

    // 3. Video Player Web Component (<tukuai-player>)
    class TukuaiPlayerComponent extends HTMLElement {
        static get observedAttributes() {
            return ['theme', 'mode', 'url', 'src', 'title', 'pic', 'poster', 'loop', 'autoplay', 'muted', 'crossorigin'];
        }

        attributeChangedCallback(attr, oldVal, newVal) {
            if (oldVal === newVal) return;

            if (attr === 'title') {
                if (newVal !== null) {
                    this._titleAttr = newVal;
                    this.removeAttribute('title');
                }
                return;
            }

            if (!this._els) return;
            const { video, playedBar, loadedBar, timeLabel } = this._els;

            if (attr === 'url' || attr === 'src' || attr === 'crossorigin') {
                const nextUrl = this.getAttribute('url') || this.getAttribute('src') || '';
                video.pause();
                playedBar.style.width = '0%';
                loadedBar.style.width = '0%';
                timeLabel.textContent = '00:00 / 00:00';
                this._applyVideoSrc(nextUrl);
            } else if (attr === 'pic' || attr === 'poster') {
                const nextPic = this.getAttribute('pic') || this.getAttribute('poster') || '';
                if (nextPic) video.poster = nextPic;
                else video.removeAttribute('poster');
            } else if (attr === 'loop') {
                video.loop = isEnabledAttr(this, 'loop');
            } else if (attr === 'autoplay') {
                video.autoplay = isEnabledAttr(this, 'autoplay');
            } else if (attr === 'muted') {
                const mutedOn = isEnabledAttr(this, 'muted');
                video.muted = mutedOn;
                video.defaultMuted = mutedOn;
                if (mutedOn) video.setAttribute('muted', '');
                else video.removeAttribute('muted');
                if (this._syncVol) this._syncVol(mutedOn ? 0 : video.volume);
            }
        }

        _applyVideoSrc(url) {
            if (!this._els) return;
            const { video } = this._els;
            this._corsFallbackTried = false;
            if (!url) {
                video.removeAttribute('src');
                video.load();
                return;
            }
            const corsAttr = this.getAttribute('crossorigin');
            if (corsAttr === 'none') {
                video.removeAttribute('crossorigin');
            } else {
                video.crossOrigin = corsAttr || 'anonymous';
            }
            video.src = url;
        }

        connectedCallback() {
            this._cleanup();

            const rawTitle = this.getAttribute('title');
            if (rawTitle !== null) {
                this._titleAttr = rawTitle;
                this.removeAttribute('title');
            }

            const url = this.getAttribute('url') || this.getAttribute('src') || '';
            const pic = this.getAttribute('pic') || this.getAttribute('poster') || '';
            const isLoop = isEnabledAttr(this, 'loop');
            const isAutoplay = isEnabledAttr(this, 'autoplay');
            const isMuted = isEnabledAttr(this, 'muted');

            this.innerHTML = `
        <div class="tk-video-wrapper">
          <div class="tk-video-glow"></div>
          <div class="tk-video-core">
            <video class="tk-video"
              preload="metadata"
              playsinline
              webkit-playsinline
              x5-playsinline>
            </video>
            <button type="button" class="tk-big-play" aria-label="Play video">
              <svg viewBox="0 0 24 24">
                <path d="M5.5 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z"/>
              </svg>
            </button>
            <div class="tk-v-controls">
              <button type="button" class="tk-v-btn tk-v-play-btn" aria-label="Play or pause">
                <svg class="icon-v-play" viewBox="0 0 24 24">
                  <path d="M5.5 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z"/>
                </svg>
                <svg class="icon-v-pause" style="display:none;" viewBox="0 0 24 24">
                  <path d="M5 5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5zm9 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V5z"/>
                </svg>
              </button>
              <span class="tk-v-time">00:00 / 00:00</span>
              <div class="tk-v-bar-wrap">
                <div class="tk-v-bar">
                  <div class="tk-v-loaded"></div>
                  <div class="tk-v-played">
                    <div class="tk-v-thumb"></div>
                  </div>
                </div>
              </div>
              <div class="tk-v-vol-wrap">
                <button type="button" class="tk-v-btn tk-v-vol-btn" aria-label="Toggle mute">
                  <svg class="icon-vol-up" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                  <svg class="icon-vol-mute" style="display:none;" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                </button>
                <div class="tk-v-vol-slider">
                  <div class="tk-v-vol-bar">
                    <div class="tk-v-vol-fill"></div>
                  </div>
                </div>
              </div>
              <button type="button" class="tk-v-btn tk-v-camera-btn" aria-label="Capture frame">
                <svg viewBox="0 0 24 24">
                  <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                </svg>
              </button>
              <button type="button" class="tk-v-btn tk-v-full-btn" aria-label="Toggle fullscreen">
                <svg class="icon-full" viewBox="0 0 24 24">
                  <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                </svg>
                <svg class="icon-exit-full" style="display:none;" viewBox="0 0 24 24">
                  <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;

            const video = this.querySelector('video');
            const playedBar = this.querySelector('.tk-v-played');
            const loadedBar = this.querySelector('.tk-v-loaded');
            const timeLabel = this.querySelector('.tk-v-time');

            this._els = { video, playedBar, loadedBar, timeLabel };
            if (pic) video.poster = pic;
            video.loop = isLoop;
            video.autoplay = isAutoplay;
            video.muted = isMuted;
            video.defaultMuted = isMuted;
            if (isMuted) video.setAttribute('muted', '');

            this._initPlayerLogic();
            this._applyVideoSrc(url);
        }

        _initPlayerLogic() {
            const ac = new AbortController();
            this._ac = ac;
            const { signal } = ac;

            const { video, playedBar, loadedBar, timeLabel } = this._els;
            const core = this.querySelector('.tk-video-core');
            const controls = this.querySelector('.tk-v-controls');
            const bigPlay = this.querySelector('.tk-big-play');
            const playBtn = this.querySelector('.tk-v-play-btn');
            const iconPlay = this.querySelector('.icon-v-play');
            const iconPause = this.querySelector('.icon-v-pause');
            const barWrap = this.querySelector('.tk-v-bar-wrap');
            const volWrap = this.querySelector('.tk-v-vol-wrap');
            const volBtn = this.querySelector('.tk-v-vol-btn');
            const iconVolUp = this.querySelector('.icon-vol-up');
            const iconVolMute = this.querySelector('.icon-vol-mute');
            const volSlider = this.querySelector('.tk-v-vol-slider');
            const volFill = this.querySelector('.tk-v-vol-fill');
            const cameraBtn = this.querySelector('.tk-v-camera-btn');
            const fullBtn = this.querySelector('.tk-v-full-btn');
            const iconFull = this.querySelector('.icon-full');
            const iconExitFull = this.querySelector('.icon-exit-full');

            let lastVolume = 0.8;
            let isDraggingProgress = false;
            let dragPct = null;
            let isDraggingVol = false;
            let isHoveringControls = false;
            let suppressCoreClick = false;
            let revealOnlyOnClick = false;

            const updateVolUI = (vol) => {
                volFill.style.width = vol * 100 + '%';
                if (vol <= 0 || video.muted) {
                    iconVolUp.style.display = 'none';
                    iconVolMute.style.display = 'block';
                } else {
                    iconVolUp.style.display = 'block';
                    iconVolMute.style.display = 'none';
                }
            };
            this._syncVol = updateVolUI;

            video.volume = lastVolume;
            updateVolUI(video.muted ? 0 : lastVolume);

            const syncTimeUI = (current, duration) => {
                const pct = duration > 0 ? Math.max(0, Math.min(current / duration, 1)) : 0;
                playedBar.style.width = pct * 100 + '%';
                timeLabel.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
            };

            // Automatically retry without crossorigin when media server omits CORS headers
            video.addEventListener(
                'error',
                () => {
                    if (
                        !this._corsFallbackTried &&
                        !this.hasAttribute('crossorigin') &&
                        video.hasAttribute('crossorigin') &&
                        video.readyState === 0 &&
                        video.getAttribute('src')
                    ) {
                        this._corsFallbackTried = true;
                        const currentSrc = video.getAttribute('src');
                        video.removeAttribute('crossorigin');
                        video.src = currentSrc;
                        video.load();
                    }
                },
                { signal }
            );

            const resetIdle = () => {
                core.classList.remove('idle');
                clearTimeout(this._idleTimer);
                if (!video.paused && !isDraggingProgress && !isDraggingVol && !isHoveringControls) {
                    this._idleTimer = setTimeout(() => {
                        if (!isDraggingProgress && !isDraggingVol && !isHoveringControls) {
                            core.classList.add('idle');
                        }
                    }, 2500);
                }
            };

            const togglePlay = () => {
                if (video.paused || video.ended) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            };

            controls.addEventListener(
                'pointerenter',
                (e) => {
                    if (e.pointerType !== 'mouse') return;
                    isHoveringControls = true;
                    core.classList.remove('idle');
                    clearTimeout(this._idleTimer);
                },
                { signal }
            );
            controls.addEventListener(
                'pointerleave',
                (e) => {
                    if (e.pointerType !== 'mouse') return;
                    isHoveringControls = false;
                    resetIdle();
                },
                { signal }
            );
            controls.addEventListener('click', (e) => e.stopPropagation(), { signal });
            controls.addEventListener('dblclick', (e) => e.stopPropagation(), { signal });

            bigPlay.addEventListener(
                'click',
                (e) => {
                    e.stopPropagation();
                    togglePlay();
                },
                { signal }
            );

            playBtn.addEventListener(
                'click',
                (e) => {
                    e.stopPropagation();
                    togglePlay();
                },
                { signal }
            );

            core.addEventListener(
                'click',
                () => {
                    if (suppressCoreClick) return;
                    if (revealOnlyOnClick) {
                        revealOnlyOnClick = false;
                        return;
                    }
                    togglePlay();
                },
                { signal }
            );

            video.addEventListener(
                'play',
                () => {
                    core.classList.add('playing');
                    iconPlay.style.display = 'none';
                    iconPause.style.display = 'block';
                    resetIdle();
                },
                { signal }
            );

            video.addEventListener(
                'pause',
                () => {
                    clearTimeout(this._idleTimer);
                    core.classList.remove('playing');
                    core.classList.remove('idle');
                    iconPlay.style.display = 'block';
                    iconPause.style.display = 'none';
                },
                { signal }
            );

            core.addEventListener('pointermove', resetIdle, { signal });
            core.addEventListener(
                'pointerdown',
                (e) => {
                    revealOnlyOnClick = e.pointerType !== 'mouse' && !video.paused && core.classList.contains('idle');
                    resetIdle();
                },
                { signal }
            );
            core.addEventListener(
                'mouseleave',
                () => {
                    if (!video.paused && !isDraggingProgress && !isDraggingVol) {
                        core.classList.add('idle');
                    }
                },
                { signal }
            );

            const syncDuration = () => {
                if (Number.isFinite(video.duration) && video.duration > 0) {
                    syncTimeUI(video.currentTime, video.duration);
                }
            };
            video.addEventListener('loadedmetadata', syncDuration, { signal });
            video.addEventListener('durationchange', syncDuration, { signal });
            if (video.readyState >= 1) syncDuration();

            video.addEventListener(
                'timeupdate',
                () => {
                    if (isDraggingProgress || !Number.isFinite(video.duration) || video.duration <= 0) return;
                    syncTimeUI(video.currentTime, video.duration);
                },
                { signal }
            );

            video.addEventListener(
                'progress',
                () => {
                    if (video.buffered.length > 0 && Number.isFinite(video.duration) && video.duration > 0) {
                        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
                        loadedBar.style.width = Math.min((bufferedEnd / video.duration) * 100, 100) + '%';
                    }
                },
                { signal }
            );

            video.addEventListener(
                'ended',
                () => {
                    if (!video.loop) {
                        clearTimeout(this._idleTimer);
                        syncTimeUI(0, video.duration || 0);
                        core.classList.remove('playing');
                        core.classList.remove('idle');
                        iconPlay.style.display = 'block';
                        iconPause.style.display = 'none';
                    }
                },
                { signal }
            );

            const calcProgressPct = (e) => {
                const rect = barWrap.getBoundingClientRect();
                if (rect.width <= 0) return 0;
                return Math.max(0, Math.min((e.clientX - rect.left) / rect.width, 1));
            };

            barWrap.addEventListener(
                'pointerdown',
                (e) => {
                    if (e.pointerType === 'mouse' && e.button !== 0) return;
                    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
                    e.stopPropagation();
                    e.preventDefault();
                    isDraggingProgress = true;
                    clearTimeout(this._idleTimer);
                    core.classList.remove('idle');
                    barWrap.classList.add('dragging');
                    dragPct = calcProgressPct(e);
                    syncTimeUI(dragPct * video.duration, video.duration);
                },
                { signal }
            );

            volBtn.addEventListener(
                'click',
                (e) => {
                    e.stopPropagation();
                    if (video.muted || video.volume === 0) {
                        video.muted = false;
                        video.volume = lastVolume > 0 ? lastVolume : 0.8;
                        updateVolUI(video.volume);
                    } else {
                        lastVolume = video.volume;
                        video.muted = true;
                        updateVolUI(0);
                    }
                },
                { signal }
            );

            const setVolume = (e) => {
                const rect = volSlider.getBoundingClientRect();
                if (rect.width <= 0) return;
                const vol = Math.max(0, Math.min((e.clientX - rect.left) / rect.width, 1));
                video.muted = false;
                video.volume = vol;
                lastVolume = vol;
                updateVolUI(vol);
            };

            volSlider.addEventListener(
                'pointerdown',
                (e) => {
                    if (e.pointerType === 'mouse' && e.button !== 0) return;
                    e.stopPropagation();
                    e.preventDefault();
                    isDraggingVol = true;
                    clearTimeout(this._idleTimer);
                    core.classList.remove('idle');
                    volWrap.classList.add('active');
                    setVolume(e);
                },
                { signal }
            );

            window.addEventListener(
                'pointermove',
                (e) => {
                    if (isDraggingProgress && Number.isFinite(video.duration) && video.duration > 0) {
                        dragPct = calcProgressPct(e);
                        syncTimeUI(dragPct * video.duration, video.duration);
                    }
                    if (isDraggingVol) setVolume(e);
                },
                { signal }
            );

            const endDrag = (commit) => {
                const wasDragging = isDraggingProgress || isDraggingVol;
                if (isDraggingProgress) {
                    isDraggingProgress = false;
                    barWrap.classList.remove('dragging');
                    if (commit && dragPct !== null && Number.isFinite(video.duration) && video.duration > 0) {
                        video.currentTime = dragPct * video.duration;
                    } else if (Number.isFinite(video.duration) && video.duration > 0) {
                        syncTimeUI(video.currentTime, video.duration);
                    }
                    dragPct = null;
                }
                if (isDraggingVol) {
                    isDraggingVol = false;
                    volWrap.classList.remove('active');
                }
                if (wasDragging) {
                    suppressCoreClick = true;
                    setTimeout(() => {
                        suppressCoreClick = false;
                    }, 0);
                    if (!video.paused) resetIdle();
                }
            };

            window.addEventListener('pointerup', () => endDrag(true), { signal });
            window.addEventListener('pointercancel', () => endDrag(false), { signal });

            cameraBtn.addEventListener(
                'click',
                (e) => {
                    e.stopPropagation();
                    if (!video.videoWidth || !video.videoHeight) return;
                    try {
                        const canvas = document.createElement('canvas');
                        canvas.width = video.videoWidth;
                        canvas.height = video.videoHeight;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                        const safeTitle = (this._titleAttr || 'TuKuai Video').replace(/[\\/:*?"<>|]/g, '_');
                        const a = document.createElement('a');
                        a.href = canvas.toDataURL('image/png');
                        a.download = `${safeTitle}_${formatTime(video.currentTime).replace(/:/g, '-')}.png`;
                        a.click();
                    } catch (err) {
                        console.error('Failed to capture video frame (possibly blocked by CORS policy):', err);
                    }
                },
                { signal }
            );

            const toggleFullscreen = () => {
                const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
                if (!fsEl) {
                    if (core.requestFullscreen) {
                        core.requestFullscreen().catch(() => {});
                    } else if (core.webkitRequestFullscreen) {
                        core.webkitRequestFullscreen();
                    } else if (video.webkitEnterFullscreen) {
                        video.webkitEnterFullscreen();
                    }
                } else if (document.exitFullscreen) {
                    document.exitFullscreen().catch(() => {});
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                }
            };

            fullBtn.addEventListener(
                'click',
                (e) => {
                    e.stopPropagation();
                    toggleFullscreen();
                },
                { signal }
            );

            core.addEventListener('dblclick', toggleFullscreen, { signal });

            const onFullscreenChange = () => {
                const isFs = (document.fullscreenElement || document.webkitFullscreenElement) === core;
                iconFull.style.display = isFs ? 'none' : 'block';
                iconExitFull.style.display = isFs ? 'block' : 'none';
            };
            document.addEventListener('fullscreenchange', onFullscreenChange, { signal });
            document.addEventListener('webkitfullscreenchange', onFullscreenChange, { signal });
        }

        _cleanup() {
            clearTimeout(this._idleTimer);
            this._idleTimer = null;
            this._syncVol = null;
            if (this._ac) {
                this._ac.abort();
                this._ac = null;
            }
            const video = this.querySelector('video');
            if (video) {
                video.pause();
                video.removeAttribute('src');
                video.load();
            }
            this._els = null;
        }

        disconnectedCallback() {
            this._cleanup();
        }
    }

    if (!customElements.get('tukuai-player')) {
        customElements.define('tukuai-player', TukuaiPlayerComponent);
    }
})();
