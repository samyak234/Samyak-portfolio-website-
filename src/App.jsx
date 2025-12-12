import React, { useState, useEffect } from 'react';
import { TVProvider } from './context/TVContext';
import CRTTelevision from './components/CRTTelevision';
import SoundController from './components/SoundController';
import ScreenContent from './components/ScreenContent';
import MobileRotationMessage from './components/MobileRotationMessage';

function App() {
    const [isMobilePortrait, setIsMobilePortrait] = useState(false);
    const [scale, setScale] = useState(1);
    const [isMobileDevice, setIsMobileDevice] = useState(false);

    useEffect(() => {
        const checkOrientationAndScale = () => {
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            setIsMobileDevice(isMobile);

            const isPortrait = window.innerHeight > window.innerWidth;

            if (isMobile) {
                // Only force rotation on actual mobile devices
                setIsMobilePortrait(isPortrait);

                if (!isPortrait) {
                    // Mobile Landscape: Scale to fit height/width aggressively
                    // Reduced base dimensions to increase calculated scale (Zoom in)
                    const scaleY = window.innerHeight / 750;
                    const scaleX = window.innerWidth / 1100;
                    // Apply a multiplier to make it look "bigger" and more immersive on small screens
                    setScale(Math.min(scaleY, scaleX) * 1.15);
                } else {
                    // Mobile Portrait: No scaling needed, message will be shown
                    setScale(1);
                }
            } else {
                // Desktop: No rotation check, No scaling (Reset to 1)
                setIsMobilePortrait(false);
                setScale(1);
            }
        };

        checkOrientationAndScale();
        window.addEventListener('resize', checkOrientationAndScale);
        return () => window.removeEventListener('resize', checkOrientationAndScale);
    }, []);

    if (isMobilePortrait) {
        return <MobileRotationMessage />;
    }

    return (
        <TVProvider>
            <SoundController />
            <div className={`w-full h-full flex items-center justify-center overflow-hidden ${isMobileDevice ? 'fixed inset-0 bg-[radial-gradient(ellipse_at_center,_#5a5448_0%,_#1a1814_100%)]' : 'min-h-screen bg-[radial-gradient(ellipse_at_center,_#5a5448_0%,_#1a1814_100%)] p-4'}`}>
                <div
                    className="relative flex items-center justify-center transition-transform duration-300 ease-out"
                    style={{
                        transform: isMobileDevice ? `scale(${scale})` : 'none',
                        width: isMobileDevice ? '70rem' : '100%',
                    }}
                >
                    <CRTTelevision>
                        <ScreenContent />
                    </CRTTelevision>
                </div>
            </div>
        </TVProvider>
    );
}

export default App;
