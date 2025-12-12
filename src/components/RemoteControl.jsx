import React from 'react';
import Draggable from 'react-draggable';
import { useTV } from '../context/TVContext';
import { useSounds } from '../utils/sounds';

const RemoteControl = () => {
    const {
        togglePower,
        changeChannel,
        nextChannel,
        prevChannel,
        adjustVolume,
        toggleMute,
        toggleColor,
        startFax,
        isPowerOn
    } = useTV();
    const soundManager = useSounds();

    const playClick = () => {
        soundManager.play('MENU_CLICK');
    };

    const handleNumberClick = (num) => {
        if (!isPowerOn) return;
        playClick();
        changeChannel(num);
    };

    const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

    React.useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const remoteContent = (
        <div className={`${isMobile ? 'relative mx-auto mt-4 w-full max-w-[340px]' : 'absolute w-48'} z-50 bg-[#1a1a1a] rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] border-b-4 border-r-4 border-black flex flex-col gap-6 cursor-move font-sans`}>

            {/* IR Blaster */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-4 bg-red-900/50 rounded-t-lg"></div>

            {/* Branding */}
            <div className="text-center">
                <div className="text-sm text-gray-500 font-bebas tracking-widest uppercase">Samyak</div>
                <div className="text-[8px] text-gray-600 uppercase font-audiowide">Remote Control</div>
            </div>

            {/* Power Section */}
            <div className="flex justify-end px-2">
                <button
                    onClick={togglePower}
                    className="w-8 h-8 rounded-full bg-red-600 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),0_2px_4px_rgba(0,0,0,0.5)] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center group"
                >
                    <svg className="w-4 h-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </button>
            </div>

            {/* Number Pad */}
            <div className="grid grid-cols-3 gap-3 px-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <button
                        key={num}
                        onClick={() => handleNumberClick(num)}
                        className="w-10 h-10 rounded-lg bg-[#2a2a2a] text-gray-300 font-bold shadow-[0_3px_0_#000,0_4px_4px_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-[3px] transition-all border-t border-white/10 text-sm"
                    >
                        {num}
                    </button>
                ))}
                <button onClick={() => isPowerOn && playClick()} className="w-10 h-10 rounded-lg bg-[#2a2a2a] text-gray-300 font-bold shadow-[0_3px_0_#000,0_4px_4px_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-[3px] transition-all border-t border-white/10 text-sm flex items-center justify-center">
                    -/--
                </button>
                <button
                    onClick={() => handleNumberClick(0)}
                    className="w-10 h-10 rounded-lg bg-[#2a2a2a] text-gray-300 font-bold shadow-[0_3px_0_#000,0_4px_4px_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-[3px] transition-all border-t border-white/10 text-sm"
                >
                    0
                </button>
                <button onClick={() => isPowerOn && playClick()} className="w-10 h-10 rounded-lg bg-[#2a2a2a] text-gray-300 font-bold shadow-[0_3px_0_#000,0_4px_4px_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-[3px] transition-all border-t border-white/10 text-sm flex items-center justify-center">
                    AV
                </button>
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between px-1 gap-2">
                {/* Volume Rocker */}
                <div className="flex flex-col gap-2 items-center">
                    <div className="text-[8px] text-gray-500 uppercase font-bold">Vol</div>
                    <div className="bg-[#222] p-1 rounded-full shadow-inner flex flex-col gap-1">
                        <button onClick={() => { if (isPowerOn) { playClick(); adjustVolume(5); } }} className="w-10 h-10 rounded-full bg-[#333] text-gray-300 shadow-[0_2px_0_#000] active:shadow-none active:translate-y-[2px] border-t border-white/5 flex items-center justify-center">+</button>
                        <button onClick={() => { if (isPowerOn) { playClick(); adjustVolume(-5); } }} className="w-10 h-10 rounded-full bg-[#333] text-gray-300 shadow-[0_2px_0_#000] active:shadow-none active:translate-y-[2px] border-t border-white/5 flex items-center justify-center">-</button>
                    </div>
                </div>

                {/* Channel Rocker */}
                <div className="flex flex-col gap-2 items-center">
                    <div className="text-[8px] text-gray-500 uppercase font-bold">CH</div>
                    <div className="bg-[#222] p-1 rounded-full shadow-inner flex flex-col gap-1">
                        <button onClick={() => { if (isPowerOn) { playClick(); nextChannel(); } }} className="w-10 h-10 rounded-full bg-[#333] text-gray-300 shadow-[0_2px_0_#000] active:shadow-none active:translate-y-[2px] border-t border-white/5 flex items-center justify-center">▲</button>
                        <button onClick={() => { if (isPowerOn) { playClick(); prevChannel(); } }} className="w-10 h-10 rounded-full bg-[#333] text-gray-300 shadow-[0_2px_0_#000] active:shadow-none active:translate-y-[2px] border-t border-white/5 flex items-center justify-center">▼</button>
                    </div>
                </div>
            </div>

            {/* Function Buttons */}
            <div className="grid grid-cols-4 gap-2 px-1">
                <button onClick={() => { if (isPowerOn) { playClick(); toggleMute(); } }} className="col-span-1 h-8 rounded bg-yellow-700/80 text-[8px] text-yellow-100 font-bold shadow-[0_2px_0_rgba(0,0,0,0.5)] active:shadow-none active:translate-y-[2px] border-t border-white/10">MUTE</button>
                <button onClick={() => isPowerOn && playClick()} className="col-span-1 h-8 rounded bg-blue-800 text-[8px] text-blue-100 font-bold shadow-[0_2px_0_rgba(0,0,0,0.5)] active:shadow-none active:translate-y-[2px] border-t border-white/10">SLEEP</button>
                <button onClick={() => { if (isPowerOn) { playClick(); startFax(); } }} className="col-span-1 h-8 rounded bg-green-800 text-[8px] text-green-100 font-bold shadow-[0_2px_0_rgba(0,0,0,0.5)] active:shadow-none active:translate-y-[2px] border-t border-white/10">FAX</button>
                <button onClick={() => { if (isPowerOn) { playClick(); toggleColor(); } }} className="col-span-1 h-8 rounded bg-purple-800 text-[8px] text-purple-100 font-bold shadow-[0_2px_0_rgba(0,0,0,0.5)] active:shadow-none active:translate-y-[2px] border-t border-white/10">COLOR</button>
            </div>

            {/* Bottom Texture */}
            <div className="mt-2 border-t border-white/5 pt-2 flex justify-center gap-1">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-gray-800"></div>
                ))}
            </div>

        </div>
    );

    if (isMobile) {
        return remoteContent;
    }

    return (
        <Draggable bounds="parent" defaultPosition={{ x: 50, y: 50 }}>
            {remoteContent}
        </Draggable>
    );
};

export default RemoteControl;
