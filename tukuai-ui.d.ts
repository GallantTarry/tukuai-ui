export type TukuaiTheme = 'dark' | 'light' | 'sunset' | 'ocean' | 'neon';

export interface TukuaiAudioAttributes {
    /** Audio file URL (.mp3, .wav, .flac, .ogg, etc.) */
    url?: string;
    /** Alias for `url` */
    src?: string;
    /** Track title */
    name?: string;
    /** Alias for `name` */
    title?: string;
    /** Artist or subtitle */
    artist?: string;
    /** Alias for `artist` */
    author?: string;
    /** Square cover artwork URL */
    cover?: string;
    /** Alias for `cover` */
    pic?: string;
    /** Built-in theme palette (default: 'dark') */
    theme?: TukuaiTheme;
    /** Legacy alias for `theme` */
    mode?: TukuaiTheme;
    /** Enable loop playback */
    loop?: boolean | '' | 'true' | 'false';
    [key: string]: unknown;
}

export interface TukuaiPlayerAttributes {
    /** Video file URL (.mp4, .webm, etc.) */
    url?: string;
    /** Alias for `url` */
    src?: string;
    /** Filename prefix used when capturing a video frame */
    title?: string;
    /** Poster preview image URL */
    pic?: string;
    /** Alias for `pic` */
    poster?: string;
    /** Built-in theme palette (default: 'dark') */
    theme?: TukuaiTheme;
    /** Legacy alias for `theme` */
    mode?: TukuaiTheme;
    /** Enable loop playback */
    loop?: boolean | '' | 'true' | 'false';
    /** Auto-start playback (pair with `muted` for browser policies) */
    autoplay?: boolean | '' | 'true' | 'false';
    /** Start video muted */
    muted?: boolean | '' | 'true' | 'false';
    /** CORS mode for frame capture; set 'none' to disable */
    crossorigin?: 'anonymous' | 'use-credentials' | 'none' | '';
    [key: string]: unknown;
}

export interface TukuaiAudioElement extends HTMLElement {}
export interface TukuaiPlayerElement extends HTMLElement {}

declare global {
    interface HTMLElementTagNameMap {
        'tukuai-audio': TukuaiAudioElement;
        'tukuai-player': TukuaiPlayerElement;
    }

    namespace JSX {
        interface IntrinsicElements {
            'tukuai-audio': TukuaiAudioAttributes;
            'tukuai-player': TukuaiPlayerAttributes;
        }
    }
}

export {};