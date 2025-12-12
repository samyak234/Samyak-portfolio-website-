import { Howl, Howler } from 'howler';
import { SOUND_URLS } from './constants';

class SoundManager {
    constructor() {
        this.sounds = {};
        this.muted = false;
        this.initialized = false;
    }

    initialize() {
        if (this.initialized) return;

        // Initialize sounds
        Object.entries(SOUND_URLS).forEach(([key, url]) => {
            this.sounds[key] = new Howl({
                src: [url],
                preload: true,
                volume: 0.5,
                onload: () => console.log(`Sound loaded: ${key}`),
                onloaderror: (id, err) => console.error(`Sound load error: ${key}`, err),
            });
        });

        this.initialized = true;
    }

    play(soundKey, options = {}) {
        if (this.muted || !this.sounds[soundKey]) return;

        const sound = this.sounds[soundKey];
        if (options.loop) sound.loop(true);
        if (options.volume) sound.volume(options.volume);

        sound.play();
        return sound;
    }

    stop(soundKey) {
        if (this.sounds[soundKey]) {
            this.sounds[soundKey].stop();
        }
    }

    fade(soundKey, from, to, duration) {
        if (this.sounds[soundKey]) {
            this.sounds[soundKey].fade(from, to, duration);
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        Howler.mute(this.muted);
        return this.muted;
    }
}

export const soundManager = new SoundManager();

export const useSounds = () => {
    // Simple hook wrapper if we need React state integration later
    // For now, direct access to the singleton is sufficient
    return soundManager;
};
