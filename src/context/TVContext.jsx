import React, { createContext, useContext, useState, useCallback } from 'react';
import { CHANNEL_MAPPING } from '../utils/constants';

const TVContext = createContext(null);

export const TVProvider = ({ children }) => {
    const [isPowerOn, setIsPowerOn] = useState(false);
    const [currentChannel, setCurrentChannel] = useState(1);
    const [volume, setVolume] = useState(50);
    const [isMuted, setIsMuted] = useState(false);
    const [isColor, setIsColor] = useState(true);
    const [signalStrength, setSignalStrength] = useState(100);

    const [isFaxing, setIsFaxing] = useState(false);

    const togglePower = useCallback(() => {
        setIsPowerOn(prev => {
            if (prev) {
                // TV is turning off, reset to default channel (About)
                setCurrentChannel(1);
            }
            return !prev;
        });
    }, []);

    const changeChannel = useCallback((channel) => {
        setCurrentChannel(channel);
    }, []);

    const nextChannel = useCallback(() => {
        const channelCount = Object.keys(CHANNEL_MAPPING).length;
        changeChannel(currentChannel >= channelCount ? 1 : currentChannel + 1);
    }, [currentChannel, changeChannel]);

    const prevChannel = useCallback(() => {
        const channelCount = Object.keys(CHANNEL_MAPPING).length;
        changeChannel(currentChannel <= 1 ? channelCount : currentChannel - 1);
    }, [currentChannel, changeChannel]);

    const adjustVolume = useCallback((amount) => {
        setVolume(prev => {
            const newVol = Math.max(0, Math.min(100, prev + amount));
            return newVol;
        });
        if (isMuted && amount !== 0) setIsMuted(false);
    }, [isMuted]);

    const toggleMute = useCallback(() => {
        setIsMuted(prev => !prev);
    }, []);

    const toggleColor = useCallback(() => {
        setIsColor(prev => !prev);
    }, []);

    const startFax = useCallback(() => {
        if (isFaxing) return;
        setIsFaxing(true);
        // Reset after animation (approx 3-4 seconds)
        setTimeout(() => {
            setIsFaxing(false);
        }, 4000);
    }, [isFaxing]);

    const value = React.useMemo(() => ({
        isPowerOn,
        currentChannel,
        volume,
        isMuted,
        isColor,
        signalStrength,
        isFaxing,
        togglePower,
        changeChannel,
        nextChannel,
        prevChannel,
        adjustVolume,
        toggleMute,
        toggleColor,
        setSignalStrength,
        startFax
    }), [
        isPowerOn,
        currentChannel,
        volume,
        isMuted,
        isColor,
        signalStrength,
        isFaxing,
        togglePower,
        changeChannel,
        nextChannel,
        prevChannel,
        adjustVolume,
        toggleMute,
        toggleColor,
        startFax
    ]);

    return (
        <TVContext.Provider value={value}>
            {children}
        </TVContext.Provider>
    );
};

export const useTV = () => {
    const context = useContext(TVContext);
    if (!context) {
        throw new Error('useTV must be used within a TVProvider');
    }
    return context;
};
