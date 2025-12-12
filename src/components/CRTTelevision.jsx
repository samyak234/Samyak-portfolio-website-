import React, { useState, useEffect, useRef } from 'react';
import { useSounds } from '../utils/sounds';

import PowerTransition from './PowerTransition';
import { useTV } from '../context/TVContext';
import { CHANNEL_MAPPING, SOUND_URLS } from '../utils/constants';
import FaxPrinter from './FaxPrinter';

const WOOD_TEXTURE = `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")`;

// Channel Color Mapping for Ambient Light
const CHANNEL_COLORS = {
    1: '#bc13fe', // Purple (Projects)
    2: '#ff0055', // Red (Experience)
    3: '#39ff14', // Green (Skills)
    4: '#00f2ff', // Cyan (About)
    5: '#4d4dff', // Blue (Games)
    6: '#ffaa00', // Orange (Contact)
    7: '#c0c0c0', // Silver (Browser)
};

const TypewriterName = React.memo(() => {
    const [text, setText] = useState('');
    const fullName = "SAMYAK MAHERCHANDANI";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index <= fullName.length) {
                setText(fullName.slice(0, index));
                index++;
            } else {
                clearInterval(interval);
            }
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <span className="relative z-10 text-gray-200 text-[0.7rem] font-bold tracking-[0.3em] uppercase drop-shadow-[0_0_2px_rgba(255,255,255,0.5)] font-audiowide flex items-center">
            {text}
            <span className="animate-pulse ml-[1px]">_</span>
        </span>
    );
});

const CRTTelevision = ({ children }) => {
    const { isPowerOn, togglePower, currentChannel, changeChannel, startFax, volume, adjustVolume, isColor, toggleColor } = useTV();
    const containerRef = useRef(null);
    const soundManager = useSounds(); // Use the centralized sound manager
    // Removed local audioRef and glareRef

    // Removed manual Audio initialization useEffect

    const playClick = () => {
        soundManager.play('MENU_CLICK');
    };

    const handleColorToggle = () => {
        if (!isPowerOn) return;
        playClick();
        toggleColor();
    };

    // Glare effect removed as per user request


    const ambientColor = isPowerOn ? (CHANNEL_COLORS[currentChannel] || '#ffffff') : '#000000';

    return (
        <div
            ref={containerRef}
            className="relative w-full max-w-[70rem] max-h-[95vh] mx-auto perspective-1000 flex items-center justify-center p-1 md:p-4 transition-colors duration-1000"
        >
            {/* DYNAMIC AMBIENT GLOW */}
            <div
                className="absolute -inset-32 z-[-1] transition-all duration-1000 ease-in-out blur-[80px]"
                style={{
                    background: `radial-gradient(circle at center, ${ambientColor} 0%, transparent 60%)`,
                    opacity: isPowerOn ? 0.6 : 0,
                    transform: 'translateZ(-100px)'
                }}
            ></div>

            {/* Main TV Body */}
            <div className="relative z-10 bg-[#3e2723] rounded-[1.5rem] md:rounded-[2rem] landscape:rounded-[2rem] p-2 md:p-6 landscape:p-6 shadow-[0_0_0_1px_rgba(0,0,0,0.3),0_30px_60px_-10px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.2),inset_0_-2px_4px_rgba(0,0,0,0.4)] flex flex-col md:flex-row landscape:flex-row gap-2 md:gap-6 landscape:gap-6 items-stretch w-full border-t border-white/10 border-b-4 border-black/30">

                {/* Wood Texture Overlay */}
                <div className="absolute inset-0 opacity-30 pointer-events-none mix-blend-overlay rounded-[2rem]" style={{ backgroundImage: WOOD_TEXTURE }}></div>

                {/* Left Side: Screen Area */}
                <div className="flex-1 relative z-10 w-full min-h-0">
                    {/* Bezel */}
                    <div className="bg-[#1a1a1a] rounded-[1.5rem] md:rounded-[2rem] p-2 md:p-4 h-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),0_0_0_4px_#000] relative overflow-hidden flex flex-col justify-center">
                        {/* Screen Container */}
                        <div className="w-full bg-black rounded-[1rem] md:rounded-[1.5rem] relative overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,1)] ring-4 md:ring-8 ring-black/40 aspect-[4/3]">

                            {/* Content */}
                            <div
                                className={`relative w-full h-full overflow-hidden rounded-[1rem] md:rounded-[1.5rem] z-0 transition-all duration-500 ${!isColor ? 'grayscale sepia contrast-125' : ''}`}
                            >
                                <PowerTransition>
                                    {children}
                                </PowerTransition>
                            </div>

                            {/* INTERACTIVE 3D GLARE - REMOVED AS REQUESTED */}
                            {/* <div
                                ref={glareRef}
                                className="absolute inset-0 z-40 pointer-events-none rounded-[1rem] md:rounded-[1.5rem] transition-transform duration-75 ease-out"
                                style={{
                                    mixBlendMode: 'screen',
                                    // Initial state
                                    background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 40%)'
                                }}
                            ></div> */}

                            {/* Static Reflections */}
                            <div className="absolute inset-0 rounded-[1rem] md:rounded-[1.5rem] pointer-events-none z-20 shadow-[inset_0_0_80px_rgba(0,0,0,0.7)]"></div>
                            <div className="absolute inset-0 z-30 pointer-events-none bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-30 rounded-[1rem] md:rounded-[1.5rem]"></div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Control Panel */}
                <div className="w-full md:w-60 landscape:w-60 flex flex-col gap-3 relative z-10 bg-[#2c1e1a] rounded-b-[1.5rem] md:rounded-b-none landscape:rounded-b-none md:rounded-r-[2rem] landscape:rounded-r-[2rem] p-3 md:p-4 landscape:p-4 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)] md:border-l landscape:border-l border-t md:border-t-0 landscape:border-t-0 border-black/50 shrink-0">

                    {/* Wood Grain Overlay for Panel */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply rounded-b-[1.5rem] md:rounded-b-none landscape:rounded-b-none md:rounded-r-[2rem] landscape:rounded-r-[2rem]" style={{ backgroundImage: WOOD_TEXTURE }}></div>

                    {/* Brand / Logo Area - Neon Style */}
                    <div className="relative text-center border-b-2 border-[#1a110d] pb-4 mb-2 shadow-[0_1px_0_rgba(255,255,255,0.05)] flex flex-col items-center overflow-hidden">

                        {/* Main Title - Retro Neon */}
                        <div className="relative z-10 flex flex-col items-center leading-none">
                            {/* PORTFOLIO */}
                            <div
                                className={`text-3xl font-bebas tracking-[0.15em] text-[#ffebee] relative ${!isPowerOn ? 'animate-neon-flicker' : ''}`}
                                style={{
                                    textShadow: isPowerOn ? '0 0 5px #ff1744, 0 0 10px #ff1744, 0 0 20px #ff1744' : undefined
                                }}
                            >
                                PORTFOLIO
                            </div>

                            {/* WEBSITE */}
                            <div className="text-xl font-bebas tracking-[0.3em] text-[#ffebee] relative opacity-90"
                                style={{
                                    animation: !isPowerOn ? 'neon-flicker 7s infinite alternate-reverse' : 'none',
                                    textShadow: '0 0 5px #ff1744, 0 0 10px #ff1744, 0 0 20px #ff1744',
                                    opacity: isPowerOn ? 1 : 0.9
                                }}>
                                WEBSITE
                            </div>
                        </div>

                        {/* Subtitle - Dynamic "Alive" Text */}
                        <div className="relative mt-2 px-4 py-1 bg-black/40 rounded-full border border-white/10 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)] overflow-hidden group min-h-[22px] min-w-[120px] flex items-center justify-center">
                            {/* Scanning Light Effect - Subtle Silver */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] animate-[shine-move_3s_infinite_linear]"></div>

                            <TypewriterName />
                        </div>

                        {/* Decorative Neon Lines - Minimal White */}
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    </div>

                    {/* Channel Buttons Grid - Mobile: 3 cols, Desktop: 2 cols */}
                    <div className="grid grid-cols-3 md:grid-cols-2 landscape:grid-cols-2 gap-2 px-1">
                        {Object.entries(CHANNEL_MAPPING)
                            .filter(([_, { id }]) => id !== 'contact')
                            .map(([key, { id }]) => {
                                const isActive = currentChannel === parseInt(key);
                                return (
                                    <button
                                        key={key}
                                        onClick={() => isPowerOn && changeChannel(parseInt(key))}
                                        className={`
                                            relative group h-10 rounded-lg flex items-center justify-center
                                            transition-all duration-100 active:scale-[0.98]
                                            ${isActive
                                                ? 'bg-[#3e2723] shadow-[inset_0_2px_5px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.05)] translate-y-[2px]'
                                                : 'bg-[#5d4037] shadow-[0_4px_0_#271c19,0_6px_5px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:bg-[#6d4c41] -translate-y-0.5 active:shadow-none active:translate-y-[2px]'
                                            }
                                        `}
                                    >
                                        <span className={`
                                            text-[10px] font-bold tracking-wider uppercase font-audiowide
                                            ${isActive ? 'text-[#ffb74d] drop-shadow-[0_0_8px_rgba(255,183,77,0.6)]' : 'text-[#f5f5f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]'}
                                        `}>
                                            {id}
                                        </span>
                                        {/* LED Light */}
                                        <div className={`absolute top-1.5 right-1.5 w-1 h-1 rounded-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] ${isActive ? 'bg-[#ff3d00] shadow-[0_0_5px_#ff3d00]' : 'bg-[#2a1b15]'}`}></div>
                                    </button>
                                );
                            })}

                        {/* Resume Button (6th slot) */}
                        <button
                            onClick={() => isPowerOn && startFax()}
                            className="relative group h-10 rounded-lg flex items-center justify-center bg-[#455a64] shadow-[0_4px_0_#263238,0_6px_5px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:bg-[#546e7a] -translate-y-0.5 active:shadow-none active:translate-y-[2px] active:scale-[0.98] transition-all"
                        >
                            <span className="text-[10px] md:text-xs font-bold tracking-wider text-white uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] font-audiowide">RESUME</span>
                        </button>
                    </div>

                    {/* Large Contact Button */}
                    <div className="mt-1 px-1">
                        <button
                            onClick={() => isPowerOn && changeChannel(6)}
                            className="w-full relative group h-14 rounded-xl flex items-center justify-center bg-gradient-to-b from-[#ff9100] to-[#ff6d00] shadow-[0_6px_0_#bf360c,0_10px_15px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:from-[#ffa726] hover:to-[#ff9100] -translate-y-1 active:shadow-none active:translate-y-[2px] active:scale-[0.98] transition-all overflow-hidden"
                        >
                            {/* Shine Effect Overlay */}
                            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine-move_1.5s_infinite_linear] bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[-20deg] w-full h-full z-20 pointer-events-none"></div>

                            {/* Button Text */}
                            <span className="relative z-10 text-xl md:text-2xl font-bebas tracking-[0.25em] text-white uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]" style={{ textShadow: '2px 2px 0px #bf360c' }}>
                                CONTACT ME
                            </span>
                        </button>
                    </div>

                    {/* Controls Area (Knob & Toggles) */}
                    <div className="mt-auto bg-[#1a110d] rounded-xl p-4 shadow-[inset_0_2px_6px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.05)] flex flex-col gap-4">

                        {/* Volume Knob Section - Simplified for brevity in diff, keeping functionality */}
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] text-[#d7ccc8] font-bold tracking-widest uppercase text-center drop-shadow-md">Volume</span>
                                <div className="flex gap-2">
                                    <button onClick={() => isPowerOn && adjustVolume(-10)} className="w-8 h-8 rounded-lg bg-[#2a1b15] shadow-[0_3px_0_#000,inset_0_1px_1px_rgba(255,255,255,0.1)] active:translate-y-[1px] active:shadow-none text-[#d7ccc8] text-lg flex items-center justify-center hover:bg-[#3e2723] hover:text-[#ffb74d] transition-all border border-white/5">-</button>
                                    <button onClick={() => isPowerOn && adjustVolume(10)} className="w-8 h-8 rounded-lg bg-[#2a1b15] shadow-[0_3px_0_#000,inset_0_1px_1px_rgba(255,255,255,0.1)] active:translate-y-[1px] active:shadow-none text-[#d7ccc8] text-lg flex items-center justify-center hover:bg-[#3e2723] hover:text-[#ffb74d] transition-all border border-white/5">+</button>
                                </div>
                            </div>

                            {/* The Knob */}
                            <div className="relative flex items-center justify-center">
                                {/* Ticks Ring */}
                                <div className="absolute w-20 h-20 rounded-full pointer-events-none">
                                    {[...Array(12)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={`absolute w-1 h-1.5 ${i * 8.3 <= volume ? 'bg-[#ffb74d] shadow-[0_0_5px_rgba(255,183,77,0.5)]' : 'bg-[#4a3b2a]'}`}
                                            style={{
                                                top: '50%',
                                                left: '50%',
                                                transform: `translate(-50%, -50%) rotate(${i * 24 - 135}deg) translateY(-35px)`,
                                                transition: 'background-color 0.2s'
                                            }}
                                        ></div>
                                    ))}
                                </div>

                                {/* Knob Body */}
                                <div
                                    className="relative w-16 h-16 rounded-full cursor-ns-resize group z-10"
                                    onWheel={(e) => {
                                        e.preventDefault();
                                        if (isPowerOn) adjustVolume(e.deltaY > 0 ? -5 : 5);
                                    }}
                                    style={{
                                        background: 'conic-gradient(from 180deg at 50% 50%, #2a2a2a 0deg, #1a1a1a 180deg, #2a2a2a 360deg)',
                                        boxShadow: '0 8px 16px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.1), 0 0 0 1px #000'
                                    }}
                                >
                                    {/* Knurled Texture Effect (CSS Pattern) */}
                                    <div className="absolute inset-0 rounded-full opacity-30" style={{ backgroundImage: 'repeating-conic-gradient(#000 0deg 1deg, transparent 1deg 3deg)' }}></div>

                                    {/* Inner Cap */}
                                    <div className="absolute inset-2 rounded-full bg-[#151515] shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]"></div>

                                    {/* Rotating Indicator */}
                                    <div
                                        className="absolute inset-0 rounded-full"
                                        style={{ transform: `rotate(${(volume / 100) * 270 - 135}deg)`, transition: 'transform 0.1s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                    >
                                        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-1 h-4 bg-[#ffb74d] shadow-[0_0_8px_rgba(255,183,77,0.8)] rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Controls: Power & Color */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-3">

                            {/* Color Toggle Switch */}
                            <div className="flex flex-col items-center gap-1">
                                <span className="text-[10px] text-[#d7ccc8] font-bold tracking-widest uppercase drop-shadow-md">Color</span>
                                <div
                                    onClick={handleColorToggle}
                                    className="w-12 h-6 bg-[#0a0a0a] rounded-full relative cursor-pointer shadow-[inset_0_2px_4px_rgba(0,0,0,1),0_1px_0_rgba(255,255,255,0.1)] border border-[#3e2723]"
                                >
                                    <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 h-0.5 bg-[#1a1a1a] rounded-full"></div>
                                    <div className={`absolute top-0.5 w-5 h-5 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.3)] transition-all duration-200 flex items-center justify-center ${isColor ? 'left-[26px] bg-gradient-to-b from-[#4caf50] to-[#2e7d32]' : 'left-0.5 bg-gradient-to-b from-[#bdbdbd] to-[#757575]'}`}>
                                        <div className="w-1.5 h-1.5 rounded-full bg-black/20"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Power Button */}
                            <div className="relative flex flex-col items-center gap-1">
                                <span className="text-[10px] text-[#d7ccc8] font-bold tracking-widest uppercase drop-shadow-md">Power</span>

                                {/* Animated Arrow Indicator */}
                                {!isPowerOn && (
                                    <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none z-50">
                                        <svg
                                            width="60"
                                            height="40"
                                            viewBox="0 0 60 40"
                                            className="rotate-180 animate-[bounce-right_1s_infinite_alternate]"
                                            style={{ filter: 'drop-shadow(0 0 2px rgba(255, 183, 77, 0.8))' }}
                                        >
                                            {/* Squiggly Arrow Body */}
                                            <path
                                                d="M10,20 C15,10 25,30 35,20 C45,10 55,20 58,20"
                                                fill="none"
                                                stroke="#ffb74d"
                                                strokeWidth="3"
                                                strokeLinecap="round"
                                            />
                                            {/* Arrowhead */}
                                            <path
                                                d="M50,14 L58,20 L50,26"
                                                fill="none"
                                                stroke="#ffb74d"
                                                strokeWidth="3"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span className="text-[#ffb74d] font-black text-xs tracking-widest whitespace-nowrap animate-pulse drop-shadow-md bg-black/50 px-1 rounded">START HERE</span>

                                        <style>{`
                                            @keyframes bounce-right {
                                                0% { transform: translateX(0) rotate(180deg); }
                                                100% { transform: translateX(-10px) rotate(180deg); }
                                            }
                                        `}</style>
                                    </div>
                                )}

                                <button
                                    onClick={togglePower}
                                    className={`
                                        w-14 h-14 rounded-full border-[3px] flex items-center justify-center transition-all duration-300 relative overflow-hidden group
                                        ${isPowerOn
                                            ? 'bg-[#3f0000] border-[#b71c1c] shadow-[0_0_20px_rgba(255,0,0,0.6),inset_0_2px_4px_rgba(0,0,0,0.5)]'
                                            : 'bg-[#1a0000] border-[#3e2723] shadow-[inset_0_2px_4px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,183,77,0.3)] hover:border-[#ff9100]/40 hover:scale-105'
                                        }
                                    `}
                                >
                                    {/* Button Texture */}
                                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), transparent)' }}></div>

                                    {/* Light / Symbol */}
                                    <div className={`relative z-10 w-6 h-6 rounded-full transition-all duration-300 flex items-center justify-center`}>
                                        {/* Power Icon */}
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                                            className={`w-full h-full transition-all duration-300 ${isPowerOn ? 'text-[#ff0000] drop-shadow-[0_0_8px_#ff0000]' : 'text-[#3e2723] group-hover:text-[#ffb74d] group-hover:drop-shadow-[0_0_8px_rgba(255,183,77,0.8)]'}`}>
                                            <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
                                            <line x1="12" y1="2" x2="12" y2="12"></line>
                                        </svg>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>


            {/* Fax Printer Animation */}
            <FaxPrinter />

            {/* Floor Shadow */}
            <div className="absolute -bottom-8 left-10 right-10 h-12 bg-black/50 blur-3xl rounded-[50%] z-[-1]"></div>
        </div >
    );
};

export default CRTTelevision;
