import React, { useRef, useEffect } from 'react';
import { useTV } from '../context/TVContext';
import { CHANNEL_MAPPING } from '../utils/constants';

const StaticOverlay = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const { currentChannel, signalStrength, isPowerOn } = useTV();
    const animationRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext('2d', { alpha: false }); // Optimization: disable alpha if not needed for the noise itself

        const resizeCanvas = () => {
            if (container) {
                canvas.width = container.clientWidth;
                canvas.height = container.clientHeight;
            }
        };

        // Initial resize
        resizeCanvas();

        // Use ResizeObserver for robust sizing
        const resizeObserver = new ResizeObserver(() => {
            resizeCanvas();
        });
        resizeObserver.observe(container);

        const drawNoise = () => {
            if (!ctx) return;

            const w = canvas.width;
            const h = canvas.height;
            if (w === 0 || h === 0) return;

            const iData = ctx.createImageData(w, h);
            const buffer32 = new Uint32Array(iData.data.buffer);
            const len = buffer32.length;

            for (let i = 0; i < len; i++) {
                // Generate random grayscale value
                const gray = Math.random() * 255 | 0;
                // ABGR format (little endian) - Alpha is highest byte
                buffer32[i] = (255 << 24) | (gray << 16) | (gray << 8) | gray;
            }

            ctx.putImageData(iData, 0, 0);
            animationRef.current = requestAnimationFrame(drawNoise);
        };

        drawNoise();

        return () => {
            resizeObserver.disconnect();
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    // Determine visibility
    const isValidChannel = !!CHANNEL_MAPPING[currentChannel];
    const isLowSignal = signalStrength < 85;
    const shouldShow = isPowerOn && (!isValidChannel || isLowSignal);

    if (!shouldShow) return null;

    return (
        <div ref={containerRef} className="absolute inset-0 z-50 pointer-events-none overflow-hidden bg-black">
            <canvas
                ref={canvasRef}
                className="block w-full h-full opacity-100"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-50 font-mono text-crt-green">
                <div className="bg-black/80 p-6 border border-crt-green/50 shadow-[0_0_20px_rgba(57,255,20,0.2)] backdrop-blur-sm max-w-[90%]">
                    <div className="flex flex-col items-center gap-2">
                        <div className="text-6xl md:text-8xl font-black tracking-tighter animate-pulse glitch-text" data-text="NO SIGNAL">
                            NO SIGNAL
                        </div>
                        <div className="w-full h-0.5 bg-crt-green/50 my-2"></div>
                        <div className="flex justify-between w-full text-xs md:text-sm opacity-80">
                            <span>SYS.ERR.404</span>
                            <span>FREQ: {Math.floor(Math.random() * 900) + 100}MHz</span>
                        </div>
                        <div className="mt-4 text-xs font-mono opacity-60 w-full text-left space-y-1">
                            <p>&gt; SEARCHING_UPLINK...</p>
                            <p>&gt; ENCRYPTION: FAILED</p>
                            <p>&gt; RETRYING IN 3...2...1...</p>
                        </div>
                        <div className="mt-4 w-full bg-crt-green/10 h-1 overflow-hidden">
                            <div className="h-full bg-crt-green w-1/3 animate-[tracking-noise_2s_infinite_linear]"></div>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-8 left-8 text-xs opacity-50">
                    <p>CH: {currentChannel.toString().padStart(2, '0')}</p>
                    <p>SIG: {Math.floor(signalStrength)}%</p>
                </div>
            </div>
        </div>
    );
};
export default StaticOverlay;
