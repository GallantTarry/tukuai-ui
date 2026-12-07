/**
 * 🎬 TuKuai-UI 纯原生重制版视频播放器 (免 DPlayer 依赖，零外部库)
 * Author: GallantTarry (土块)
 * License: MIT
 */
class TukuaiPlayerComponent extends HTMLElement {
    static get observedAttributes() {
        return ['mode', 'url', 'title', 'pic', 'loop', 'autoplay'];
    }

    connectedCallback() {
        const url = this.getAttribute('url') || this.getAttribute('src') || '';
        const title = this.getAttribute('title') || '土块视频';
        const pic = this.getAttribute('pic') || this.getAttribute('poster') || '';
        const isLoop = this.hasAttribute('loop') && this.getAttribute('loop') !== 'false';
        const isAutoplay = this.hasAttribute('autoplay');

        this.innerHTML = `
            <div class="tk-video-wrapper">
                <div class="tk-video-glow"></div>
                <div class="tk-video-core">
                    <!-- 原生 HTML5 Video 核心 -->
                    <video class="tk-video" 
                           src="${url}" 
                           poster="${pic}" 
                           preload="metadata" 
                           playsinline 
                           webkit-playsinline 
                           x5-playsinline
                           ${isLoop ? 'loop' : ''}
                           ${isAutoplay ? 'autoplay' : ''}>
                    </video>

                    <!-- 画面中央大微光播放圆钮 (完美正中居中饱满圆角矢量三角) -->
                    <div class="tk-big-play" title="播放">
                        <svg viewBox="0 0 24 24"><path d="M5.5 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z"/></svg>
                    </div>

                    <!-- 底部专属控制器 -->
                    <div class="tk-v-controls">
                        <!-- 播放/暂停小按钮 -->
                        <button class="tk-v-btn tk-v-play-btn" title="播放/暂停 (Space)">
                            <svg class="icon-v-play" viewBox="0 0 24 24"><path d="M5.5 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z"/></svg>
                            <svg class="icon-v-pause" style="display:none;" viewBox="0 0 24 24"><path d="M5 5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5zm9 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V5z"/></svg>
                        </button>

                        <!-- 时间戳 -->
                        <span class="tk-v-time">00:00 / 00:00</span>

                        <!-- 流光胶囊进度条 -->
                        <div class="tk-v-bar-wrap" title="拖拽或点击调整进度">
                            <div class="tk-v-bar">
                                <div class="tk-v-loaded"></div>
                                <div class="tk-v-played">
                                    <div class="tk-v-thumb"></div>
                                </div>
                            </div>
                        </div>

                        <!-- 音量调节 -->
                        <div class="tk-v-vol-wrap">
                            <button class="tk-v-btn tk-v-vol-btn" title="静音/恢复音量">
                                <svg class="icon-vol-up" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                                <svg class="icon-vol-mute" style="display:none;" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
                            </button>
                            <div class="tk-v-vol-slider" title="音量调节">
                                <div class="tk-v-vol-bar">
                                    <div class="tk-v-vol-fill"></div>
                                </div>
                            </div>
                        </div>

                        <!-- 📸 一键高清截帧按钮 -->
                        <button class="tk-v-btn tk-v-camera-btn" title="保存当前画面截图">
                            <svg viewBox="0 0 24 24"><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>
                        </button>

                        <!-- ⛶ 全屏按钮 -->
                        <button class="tk-v-btn tk-v-full-btn" title="全屏 (F)">
                            <svg class="icon-full" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
                            <svg class="icon-exit-full" style="display:none;" viewBox="0 0 24 24"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.initPlayerLogic(title);
    }

    initPlayerLogic(title) {
        const video = this.querySelector('video');
        const core = this.querySelector('.tk-video-core');
        const bigPlay = this.querySelector('.tk-big-play');
        const playBtn = this.querySelector('.tk-v-play-btn');
        const iconPlay = this.querySelector('.icon-v-play');
        const iconPause = this.querySelector('.icon-v-pause');
        const barWrap = this.querySelector('.tk-v-bar-wrap');
        const playedBar = this.querySelector('.tk-v-played');
        const loadedBar = this.querySelector('.tk-v-loaded');
        const timeLabel = this.querySelector('.tk-v-time');

        // 音量、截图、全屏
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
        video.volume = lastVolume;
        volFill.style.width = (lastVolume * 100) + '%';

        const formatTime = (secs) => {
            if (isNaN(secs) || secs < 0) return '00:00';
            const m = Math.floor(secs / 60).toString().padStart(2, '0');
            const s = Math.floor(secs % 60).toString().padStart(2, '0');
            return `${m}:${s}`;
        };

        // 1. 播放/暂停控制
        const togglePlay = () => {
            if (video.paused || video.ended) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        };

        bigPlay.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePlay();
        });

        playBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePlay();
        });

        video.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePlay();
        });

        video.addEventListener('play', () => {
            core.classList.add('playing');
            iconPlay.style.display = 'none';
            iconPause.style.display = 'block';
        });

        video.addEventListener('pause', () => {
            core.classList.remove('playing');
            core.classList.remove('idle');
            iconPlay.style.display = 'block';
            iconPause.style.display = 'none';
        });

        // 2. 自动隐藏控制栏 (闲置 2.5 秒后自动淡出)
        let idleTimer = null;
        const resetIdle = () => {
            core.classList.remove('idle');
            clearTimeout(idleTimer);
            if (!video.paused) {
                idleTimer = setTimeout(() => {
                    core.classList.add('idle');
                }, 2500);
            }
        };

        core.addEventListener('mousemove', resetIdle);
        core.addEventListener('mouseleave', () => {
            if (!video.paused) core.classList.add('idle');
        });

        // 3. 进度与缓冲更新
        video.addEventListener('timeupdate', () => {
            if (!video.duration) return;
            const pct = (video.currentTime / video.duration) * 100;
            playedBar.style.width = pct + '%';
            timeLabel.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
        });

        video.addEventListener('progress', () => {
            if (video.buffered.length > 0 && video.duration) {
                const bufferedEnd = video.buffered.end(video.buffered.length - 1);
                loadedBar.style.width = (bufferedEnd / video.duration * 100) + '%';
            }
        });

        video.addEventListener('ended', () => {
            if (!video.loop) {
                playedBar.style.width = '0%';
                timeLabel.textContent = `00:00 / ${formatTime(video.duration)}`;
                core.classList.remove('playing');
                core.classList.remove('idle');
                iconPlay.style.display = 'block';
                iconPause.style.display = 'none';
            }
        });

        // 4. 进度条拖拽与跳转
        let isDraggingProgress = false;
        const setProgress = (e) => {
            if (!video.duration) return;
            const rect = barWrap.getBoundingClientRect();
            const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
            const pct = clickX / rect.width;
            playedBar.style.width = (pct * 100) + '%';
            video.currentTime = pct * video.duration;
        };

        barWrap.addEventListener('mousedown', (e) => {
            isDraggingProgress = true;
            setProgress(e);
        });

        // 5. 音量控制
        const updateVolUI = (vol) => {
            volFill.style.width = (vol * 100) + '%';
            if (vol <= 0 || video.muted) {
                iconVolUp.style.display = 'none';
                iconVolMute.style.display = 'block';
            } else {
                iconVolUp.style.display = 'block';
                iconVolMute.style.display = 'none';
            }
        };

        volBtn.addEventListener('click', (e) => {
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
        });

        let isDraggingVol = false;
        const setVolume = (e) => {
            const rect = volSlider.getBoundingClientRect();
            const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
            const vol = Math.max(0, Math.min(clickX / rect.width, 1));
            video.muted = false;
            video.volume = vol;
            lastVolume = vol;
            updateVolUI(vol);
        };

        volSlider.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            isDraggingVol = true;
            setVolume(e);
        });

        window.addEventListener('mousemove', (e) => {
            if (isDraggingProgress) setProgress(e);
            if (isDraggingVol) setVolume(e);
        });

        window.addEventListener('mouseup', () => {
            isDraggingProgress = false;
            isDraggingVol = false;
        });

        // 6. 📸 Canvas 一键高清截帧
        cameraBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!video.videoWidth) return;
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const a = document.createElement('a');
            a.href = canvas.toDataURL('image/png');
            a.download = `${title}_${formatTime(video.currentTime).replace(':', '-')}.png`;
            a.click();
        });

        // 7. ⛶ 全屏切换
        const toggleFullscreen = () => {
            if (!document.fullscreenElement) {
                if (core.requestFullscreen) {
                    core.requestFullscreen();
                } else if (core.webkitRequestFullscreen) {
                    core.webkitRequestFullscreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                }
            }
        };

        fullBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFullscreen();
        });

        video.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            toggleFullscreen();
        });

        document.addEventListener('fullscreenchange', () => {
            if (document.fullscreenElement === core) {
                iconFull.style.display = 'none';
                iconExitFull.style.display = 'block';
            } else {
                iconFull.style.display = 'block';
                iconExitFull.style.display = 'none';
            }
        });
    }

    disconnectedCallback() {
        const video = this.querySelector('video');
        if (video) {
            video.pause();
            video.src = '';
        }
    }
}

customElements.define('tukuai-player', TukuaiPlayerComponent);
