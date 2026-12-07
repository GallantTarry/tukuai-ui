/**
 * 🎵 TuKuai-UI 原生重制版音频组件 (100% 纯原生驱动，1:1 复刻经典 APlayer 交互)
 * Author: GallantTarry (土块)
 * License: MIT
 */
class TukuaiAudioComponent extends HTMLElement {
    static get observedAttributes() {
        return ['mode', 'url', 'name', 'artist', 'cover', 'loop'];
    }

    connectedCallback() {
        const url = this.getAttribute('url') || this.getAttribute('src') || '';
        const name = this.getAttribute('name') || this.getAttribute('title') || '未知音频';
        const artist = this.getAttribute('artist') || this.getAttribute('author') || '';
        const cover = this.getAttribute('cover') || this.getAttribute('pic') || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="%23333"><rect width="24" height="24" rx="4"/></svg>';
        const isLoop = this.hasAttribute('loop') && this.getAttribute('loop') !== 'false';

        this.innerHTML = `
            <div class="tk-player">
                <!-- 1. 左侧圆角方形封面 + 经典居中/右下角动效按钮 -->
                <div class="tk-pic-box paused" title="点击播放/暂停">
                    <img class="tk-pic" src="${cover}" alt="${name}">
                    <button class="tk-play-btn" aria-label="播放/暂停">
                        <!-- 饱满大圆角播放三角 (完美正中居中) -->
                        <svg class="icon-play" viewBox="0 0 24 24"><path d="M5.5 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z"/></svg>
                        <!-- 饱满双圆角暂停柱条 (完美正中居中) -->
                        <svg class="icon-pause" style="display:none;" viewBox="0 0 24 24"><path d="M5 5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5zm9 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V5z"/></svg>
                    </button>
                </div>

                <!-- 2. 右侧歌曲信息与进度控制 -->
                <div class="tk-info">
                    <div class="tk-music-meta">
                        <span class="tk-title" title="${name}">${name}</span>
                        <span class="tk-artist">${artist}</span>
                    </div>

                    <div class="tk-controller">
                        <!-- 胶囊进度条 -->
                        <div class="tk-bar-wrap" title="点击跳转进度">
                            <div class="tk-bar">
                                <div class="tk-loaded"></div>
                                <div class="tk-played">
                                    <div class="tk-thumb"></div>
                                </div>
                            </div>
                        </div>

                        <!-- 播放时间 -->
                        <span class="tk-time">00:00 / 00:00</span>

                        <!-- 操作按键：纵向浮动音量 + 循环 -->
                        <div class="tk-actions">
                            <!-- 纵向音量控制 -->
                            <div class="tk-volume-wrap">
                                <!-- 鼠标悬停向上浮出的纵向音量槽 -->
                                <div class="tk-volume-bar-wrap" title="上下拖动调节音量">
                                    <div class="tk-volume-bar">
                                        <div class="tk-volume-fill"></div>
                                    </div>
                                </div>
                                <button class="tk-btn-icon tk-volume-btn" title="静音 / 恢复音量">
                                    <svg class="icon-vol-up" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                                    <svg class="icon-vol-mute" style="display:none;" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
                                </button>
                            </div>

                            <!-- 循环播放开关 -->
                            <button class="tk-btn-icon tk-loop-btn ${isLoop ? 'active' : ''}" title="单曲循环">
                                <svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- 纯原生 HTML5 Audio 核心 -->
                <audio src="${url}" preload="metadata" ${isLoop ? 'loop' : ''}></audio>
            </div>
        `;

        this.initAudioLogic();
    }

    initAudioLogic() {
        const audio = this.querySelector('audio');
        const picBox = this.querySelector('.tk-pic-box');
        const iconPlay = this.querySelector('.icon-play');
        const iconPause = this.querySelector('.icon-pause');
        const playedBar = this.querySelector('.tk-played');
        const loadedBar = this.querySelector('.tk-loaded');
        const barWrap = this.querySelector('.tk-bar-wrap');
        const timeLabel = this.querySelector('.tk-time');

        // 音量与循环控件
        const volumeBtn = this.querySelector('.tk-volume-btn');
        const iconVolUp = this.querySelector('.icon-vol-up');
        const iconVolMute = this.querySelector('.icon-vol-mute');
        const volumeBarWrap = this.querySelector('.tk-volume-bar-wrap');
        const volumeBar = this.querySelector('.tk-volume-bar');
        const volumeFill = this.querySelector('.tk-volume-fill');
        const loopBtn = this.querySelector('.tk-loop-btn');

        let lastVolume = 0.8;
        audio.volume = lastVolume;
        volumeFill.style.height = (lastVolume * 100) + '%';

        const formatTime = (secs) => {
            if (isNaN(secs) || secs < 0) return '00:00';
            const m = Math.floor(secs / 60).toString().padStart(2, '0');
            const s = Math.floor(secs % 60).toString().padStart(2, '0');
            return `${m}:${s}`;
        };

        // 1. 播放 / 暂停切换（平滑类名切换）
        const togglePlay = () => {
            if (audio.paused) {
                audio.play().catch(() => {});
            } else {
                audio.pause();
            }
        };

        picBox.addEventListener('click', togglePlay);

        // 播放时：平滑滑至右下角并缩小
        audio.addEventListener('play', () => {
            picBox.classList.remove('paused');
            picBox.classList.add('playing');
            iconPlay.style.display = 'none';
            iconPause.style.display = 'block';
        });

        // 暂停时：平滑弹回正中央并变大
        audio.addEventListener('pause', () => {
            picBox.classList.remove('playing');
            picBox.classList.add('paused');
            iconPlay.style.display = 'block';
            iconPause.style.display = 'none';
        });

        // 2. 缓冲进度
        audio.addEventListener('progress', () => {
            if (audio.buffered.length > 0 && audio.duration) {
                const bufferedEnd = audio.buffered.end(audio.buffered.length - 1);
                const pct = (bufferedEnd / audio.duration) * 100;
                loadedBar.style.width = pct + '%';
            }
        });

        // 3. 播放进度与时间
        audio.addEventListener('timeupdate', () => {
            if (!audio.duration) return;
            const pct = (audio.currentTime / audio.duration) * 100;
            playedBar.style.width = pct + '%';
            timeLabel.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        });

        audio.addEventListener('ended', () => {
            if (!audio.loop) {
                playedBar.style.width = '0%';
                timeLabel.textContent = `00:00 / ${formatTime(audio.duration)}`;
                picBox.classList.remove('playing');
                picBox.classList.add('paused');
                iconPlay.style.display = 'block';
                iconPause.style.display = 'none';
            }
        });

        // 4. 进度条拖拽与点击
        let isDraggingProgress = false;
        const setProgress = (e) => {
            if (!audio.duration) return;
            const rect = barWrap.getBoundingClientRect();
            const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
            const pct = clickX / rect.width;
            playedBar.style.width = (pct * 100) + '%';
            audio.currentTime = pct * audio.duration;
        };

        barWrap.addEventListener('mousedown', (e) => {
            isDraggingProgress = true;
            setProgress(e);
        });

        // 5. 纵向音量控制逻辑 (自底向上调节)
        const updateVolumeUI = (vol) => {
            volumeFill.style.height = (vol * 100) + '%';
            if (vol <= 0 || audio.muted) {
                iconVolUp.style.display = 'none';
                iconVolMute.style.display = 'block';
            } else {
                iconVolUp.style.display = 'block';
                iconVolMute.style.display = 'none';
            }
        };

        volumeBtn.addEventListener('click', (e) => {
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
        });

        let isDraggingVolume = false;
        const setVolume = (e) => {
            const rect = volumeBar.getBoundingClientRect();
            const clickY = rect.bottom - e.clientY;
            const vol = Math.max(0, Math.min(clickY / rect.height, 1));
            audio.muted = false;
            audio.volume = vol;
            lastVolume = vol;
            updateVolumeUI(vol);
        };

        const onVolStart = (e) => {
            e.stopPropagation();
            isDraggingVolume = true;
            volumeBarWrap.classList.add('active');
            setVolume(e);
        };

        volumeBar.addEventListener('mousedown', onVolStart);
        volumeBarWrap.addEventListener('mousedown', onVolStart);

        window.addEventListener('mousemove', (e) => {
            if (isDraggingProgress) setProgress(e);
            if (isDraggingVolume) setVolume(e);
        });

        window.addEventListener('mouseup', () => {
            if (isDraggingVolume) {
                volumeBarWrap.classList.remove('active');
            }
            isDraggingProgress = false;
            isDraggingVolume = false;
        });

        // 6. 循环切换按钮
        loopBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            audio.loop = !audio.loop;
            if (audio.loop) {
                loopBtn.classList.add('active');
                loopBtn.setAttribute('title', '单曲循环: 已开启');
            } else {
                loopBtn.classList.remove('active');
                loopBtn.setAttribute('title', '单曲循环: 已关闭');
            }
        });
    }

    disconnectedCallback() {
        const audio = this.querySelector('audio');
        if (audio) {
            audio.pause();
            audio.src = '';
        }
    }
}

customElements.define('tukuai-audio', TukuaiAudioComponent);
