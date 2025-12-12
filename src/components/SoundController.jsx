import React, { useEffect, useRef } from 'react';
import { useTV } from '../context/TVContext';
import { useSounds } from '../utils/sounds';
import { CHANNEL_MAPPING } from '../utils/constants';
import { Howler } from 'howler';

const SoundController = () => {
    const { isPowerOn, volume, isMuted, currentChannel, signalStrength } = useTV();
    const soundManager = useSounds();
    const staticSoundIdRef = useRef(null);
    const isStaticPlayingRef = useRef(false);

    // Initialize sounds
    useEffect(() => {
        soundManager.initialize();
    }, [soundManager]);

    // Handle Volume & Mute
    useEffect(() => {
        const globalVol = isMuted ? 0 : volume / 100;
        Howler.volume(globalVol);
    }, [volume, isMuted]);

    const isFirstMount = useRef(true);

    // Handle Power Sounds
    useEffect(() => {
        if (isFirstMount.current) {
            isFirstMount.current = false;
            return;
        }

        if (isPowerOn) {
            soundManager.play('POWER_ON');
        } else {
            soundManager.play('POWER_OFF');
            // Ensure static stops immediately on power off
            soundManager.stop('STATIC_NOISE');
            isStaticPlayingRef.current = false;
        }
    }, [isPowerOn, soundManager]);

    // Handle Channel Switch Sound
    const prevChannelRef = useRef(currentChannel);
    useEffect(() => {
        if (!isPowerOn) return;

        if (prevChannelRef.current !== currentChannel) {
            soundManager.play('CHANNEL_SWITCH');
            prevChannelRef.current = currentChannel;
        }
    }, [currentChannel, isPowerOn, soundManager]);

    // Handle Static Noise (Only for Bad Channels now)
    useEffect(() => {
        if (!isPowerOn) {
            if (isStaticPlayingRef.current) {
                soundManager.stop('STATIC_NOISE');
                isStaticPlayingRef.current = false;
            }
            return;
        }

        const isValidChannel = !!CHANNEL_MAPPING[currentChannel];
        // Removed signalStrength check to prevent static burst on every channel change
        // Now static only plays if you are on a "dead" channel
        const shouldPlayStatic = !isValidChannel;

        if (shouldPlayStatic) {
            if (!isStaticPlayingRef.current) {
                // Start static
                const staticVol = 0.4;
                soundManager.play('STATIC_NOISE', { loop: true, volume: staticVol });
                soundManager.fade('STATIC_NOISE', 0, staticVol, 500); // Slower fade in
                isStaticPlayingRef.current = true;
            }
        } else {
            if (isStaticPlayingRef.current) {
                // Stop static
                soundManager.fade('STATIC_NOISE', soundManager.sounds['STATIC_NOISE']?.volume() || 0.4, 0, 300);
                setTimeout(() => {
                    if (!isStaticPlayingRef.current) {
                        soundManager.stop('STATIC_NOISE');
                    }
                }, 300);
                isStaticPlayingRef.current = false;
            }
        }
    }, [isPowerOn, currentChannel, soundManager]);

    return null; // Logic only component
};

export default SoundController;
