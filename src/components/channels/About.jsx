import React from 'react';
import { useTypewriter } from '../../hooks/useTypewriter';
import portrait from '../../assets/pixelated_portrait_samyak_v2.png';

const About = () => {
    const bioText = "  Hi, I’m a Computer Science student specializing in Full Stack Development. I enjoy building scalable web applications and experimenting with new ideas and technologies";
    const typedBio = useTypewriter(bioText, 40);

    return (
        <div className="h-full w-full p-4 md:p-8 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 overflow-y-auto overflow-x-hidden scrollbar-hide">

            {/* Left Column: Avatar */}
            <div className="relative group shrink-0">
                {/* Holographic Container */}
                <div className="relative w-48 h-48 md:w-64 md:h-64 border-4 border-crt-green/50 p-2 bg-black/40 backdrop-blur-sm">
                    {/* Corner Accents */}
                    <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-crt-green"></div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-crt-green"></div>
                    <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-crt-green"></div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-crt-green"></div>

                    {/* Image */}
                    <div className="relative w-full h-full overflow-hidden">
                        <img
                            src={portrait}
                            alt="Samyak Avatar"
                            className="w-full h-full object-cover pixelated filter contrast-125 brightness-110 sepia-[.2] hue-rotate-[-10deg]"
                        />
                        {/* Scanline Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-40"></div>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-crt-green/10 to-transparent animate-scan pointer-events-none"></div>
                    </div>
                </div>

                {/* Under Image Stats */}
                <div className="mt-2 flex justify-between text-[10px] font-mono text-crt-green/80">
                    <span>ID: 8472-X</span>
                    <span className="animate-pulse">SYNC: 100%</span>
                </div>
            </div>

            {/* Right Column: Details */}
            <div className="flex-1 max-w-xl w-full flex flex-col gap-4">

                {/* Header Section */}
                <div>
                    <div className="flex items-center gap-2 mb-1 opacity-70">
                        <div className="w-1.5 h-1.5 bg-crt-green rounded-full animate-ping"></div>
                        <span className="text-[10px] tracking-[0.2em] text-crt-green font-audiowide">SYSTEM_USER_DETECTED</span>
                    </div>

                    <h1 className="glitch-text text-5xl md:text-7xl font-bebas text-white mb-2 tracking-widest relative z-10 drop-shadow-[0_0_10px_rgba(51,255,51,0.5)]" data-text="SAMYAK">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-crt-green via-white to-crt-green animate-pulse">SAMYAK</span>
                    </h1>
                    <h2 className="text-xl md:text-2xl text-crt-green font-audiowide tracking-widest border-b border-crt-green/30 pb-2">
                        FULL STACK ENGINEER
                    </h2>
                </div>

                {/* Bio Terminal */}
                <div className="bg-black/60 border border-crt-green/30 p-4 relative overflow-hidden shadow-[0_0_20px_rgba(51,255,51,0.1)]">
                    {/* Terminal Header */}
                    <div className="flex items-center justify-between mb-2 border-b border-crt-green/20 pb-1">
                        <span className="text-[10px] text-crt-green/60">BIO.EXE</span>
                        <div className="flex gap-1">
                            <div className="w-1.5 h-1.5 bg-crt-green/40 rounded-full"></div>
                            <div className="w-1.5 h-1.5 bg-crt-green/40 rounded-full"></div>
                        </div>
                    </div>

                    <p className="font-mono text-base md:text-lg leading-relaxed text-crt-green/90 min-h-[80px]">
                        <span className="mr-2 opacity-50">&gt;</span>
                        {typedBio}
                        <span className="animate-pulse inline-block w-2 h-4 bg-crt-green ml-1 align-middle"></span>
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="border border-crt-green/20 p-2 bg-crt-green/5 hover:bg-crt-green/10 transition-colors">
                        <div className="text-[10px] text-crt-green/60 mb-0.5">CURRENT_LOC</div>
                        <div className="text-xs font-bold">EARTH [SECTOR 7]</div>
                    </div>
                    <div className="border border-crt-green/20 p-2 bg-crt-green/5 hover:bg-crt-green/10 transition-colors">
                        <div className="text-[10px] text-crt-green/60 mb-0.5">STATUS</div>
                        <div className="text-xs font-bold text-green-400">AVAILABLE</div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default About;
