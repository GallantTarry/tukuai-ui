#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
🎨 TuKuai-UI 一键全量打包脚本 (pack.py)
功能：将 audio 与 player 的 CSS 与 JS 深度合并、内联并极限压缩为单文件 tukuai-ui.min.js
依赖：纯 Python 原生标准库，零第三方依赖
"""
import os, re, json

def minify_css(css):
    css = re.sub(r'/\*[\s\S]*?\*/', '', css)          # 移除注释
    css = re.sub(r'\s+', ' ', css)                    # 压缩连续空白与换行
    css = re.sub(r'\s*([\{\}:;,])\s*', r'\1', css)    # 移除符号两侧空格
    return css.replace(';}', '}').strip()

def clean_js(js):
    js = re.sub(r'/\*[\s\S]*?\*/', '', js)            # 移除多行注释
    js = re.sub(r'(?<!:)//.*', '', js)                # 移除单行注释(保留协议头 http://)
    lines = [line.strip() for line in js.splitlines() if line.strip()]
    return '\n'.join(lines)

def find_file(names):
    for n in names:
        if os.path.exists(n):
            return n
    raise FileNotFoundError(f"找不到文件: {' 或 '.join(names)}")

def main():
    root = os.path.dirname(os.path.abspath(__file__))
    
    # 查找 CSS 文件（兼容子目录与平铺目录）
    css_audio_path = find_file([os.path.join(root, 'audio', 'tukuai-audio.css'), os.path.join(root, 'tukuai-audio.css')])
    css_player_path = find_file([os.path.join(root, 'player', 'tukuai-player.css'), os.path.join(root, 'tukuai-player.css')])
    
    # 查找 JS 文件
    js_audio_path = find_file([os.path.join(root, 'audio', 'tukuai-audio.js'), os.path.join(root, 'tukuai-audio.js')])
    js_player_path = find_file([os.path.join(root, 'player', 'tukuai-player.js'), os.path.join(root, 'tukuai-player.js')])

    # 1. 读取并合并压缩 CSS
    with open(css_audio_path, 'r', encoding='utf-8') as f1, open(css_player_path, 'r', encoding='utf-8') as f2:
        css_combined = minify_css(f1.read() + f2.read())

    # 2. 读取并处理 JS（加上防重复注册保护）
    with open(js_audio_path, 'r', encoding='utf-8') as f3, open(js_player_path, 'r', encoding='utf-8') as f4:
        js_audio = clean_js(f3.read()).replace(
            "customElements.define('tukuai-audio', TukuaiAudioComponent);",
            "if(!customElements.get('tukuai-audio'))customElements.define('tukuai-audio',TukuaiAudioComponent);"
        )
        js_player = clean_js(f4.read()).replace(
            "customElements.define('tukuai-player', TukuaiPlayerComponent);",
            "if(!customElements.get('tukuai-player'))customElements.define('tukuai-player',TukuaiPlayerComponent);"
        )

    # 3. 组装单文件 tukuai-ui.min.js
    bundle = f"""/*!
 * 🎨 TuKuai-UI v1.0.0 (Audio & Video Web Components - All in One)
 * Author: GallantTarry (土块) | License: MIT
 */
!function(){{if(typeof document!=="undefined"&&!document.getElementById("tukuai-ui-styles")){{const s=document.createElement("style");s.id="tukuai-ui-styles";s.textContent={json.dumps(css_combined, ensure_ascii=False)};document.head.appendChild(s);}}
{js_audio}
{js_player}
}}();"""

    out_path = os.path.join(root, 'tukuai-ui.min.js')
    with open(out_path, 'w', encoding='utf-8') as out:
        out.write(bundle)

    size_kb = len(bundle.encode('utf-8')) / 1024
    print(f"[OK] Successfully packaged: {out_path} ({size_kb:.2f} KB)")

if __name__ == '__main__':
    main()
