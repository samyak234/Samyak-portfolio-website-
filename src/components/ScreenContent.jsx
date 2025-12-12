import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useTV } from '../context/TVContext';
import { CHANNEL_MAPPING } from '../utils/constants';
import StaticOverlay from './StaticOverlay';

// Lazy load channel components for performance optimization
// Lazy load channel components for performance optimization
const About = lazy(() => import('./channels/About'));
const Projects = lazy(() => import('./channels/Projects'));
const Skills = lazy(() => import('./channels/Skills'));
const Experience = lazy(() => import('./channels/Experience'));
const Contact = lazy(() => import('./channels/Contact'));
const Games = lazy(() => import('./channels/Games'));

const ScreenContent = () => {
    const { currentChannel, volume, isMuted } = useTV();
    const [showOSD, setShowOSD] = useState(false);

    // Show OSD when volume or channel changes
    useEffect(() => {
        setShowOSD(true);
        const timer = setTimeout(() => setShowOSD(false), 2000);
        return () => clearTimeout(timer);
    }, [currentChannel, volume, isMuted]);

    const renderChannel = () => {
        const channelData = CHANNEL_MAPPING[currentChannel];

        if (!channelData) return <div className="w-full h-full bg-black" />;

        switch (channelData.id) {
            case 'about': return <About />;
            case 'projects': return <Projects />;
            case 'skills': return <Skills />;
            case 'contact': return <Contact />;
            case 'experience': return <Experience />;
            case 'games': return <Games />;
            default: return <div className="w-full h-full bg-black" />;
        }
    };

    return (
        <div className="w-full h-full relative bg-black overflow-hidden">
            {/* Static Noise Overlay - Renders on top when needed */}
            <StaticOverlay />

            {/* Main Content with Suspense for Lazy Loading */}
            <Suspense fallback={
                <div className="w-full h-full bg-black flex items-center justify-center">
                    <div className="text-[#39ff14] font-mono text-xl animate-pulse tracking-widest">LOADING SYSTEM...</div>
                </div>
            }>
                {renderChannel()}
            </Suspense>

            {/* OSD (On Screen Display) */}
            {showOSD && (
                <div className="absolute top-8 right-8 flex flex-col items-end gap-2 pointer-events-none z-50">
                    <div className="text-crt-green font-mono text-xl font-bold shadow-black drop-shadow-md bg-black/50 px-2 rounded">
                        CH {currentChannel.toString().padStart(2, '0')}
                    </div>
                    <div className="flex items-center gap-2 bg-black/50 px-2 py-1 rounded">
                        <span className="text-crt-green font-mono text-sm font-bold">VOL</span>
                        <div className="w-24 h-3 bg-gray-800 border border-gray-600 relative">
                            <div
                                className={`h-full ${isMuted ? 'bg-red-500' : 'bg-crt-green'} transition-all duration-200`}
                                style={{ width: `${volume}%` }}
                            ></div>
                        </div>
                    </div>
                    {isMuted && <div className="text-red-500 font-mono text-sm font-bold animate-pulse bg-black/50 px-2 rounded">MUTE</div>}
                </div>
            )}
        </div>
    );
};

export default ScreenContent;
