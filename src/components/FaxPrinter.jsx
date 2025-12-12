import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTV } from '../context/TVContext';
import { useSounds } from '../utils/sounds';

const FaxPrinter = () => {
    const { isFaxing } = useTV();
    const soundManager = useSounds();

    useEffect(() => {
        if (isFaxing) {
            // Play printer sound
            // We loop it or play a long sound
            const soundId = soundManager.play('PRINTER', { volume: 0.3, loop: true });

            // Stop sound after animation
            const timer = setTimeout(() => {
                soundManager.stop('PRINTER');

                // Trigger download
                const link = document.createElement('a');
                link.href = '/samyak_resume_pdf.pdf';
                link.download = 'Samyak_Maherchandani_Resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

            }, 3000); // 3 seconds printing time

            return () => {
                clearTimeout(timer);
                soundManager.stop('PRINTER');
            };
        }
    }, [isFaxing, soundManager]);

    return (
        <AnimatePresence>
            {isFaxing && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 md:w-80 z-50 pointer-events-none">
                    {/* Paper Slot/Exit */}
                    <div className="w-full h-2 bg-black/50 mx-auto blur-sm"></div>

                    {/* The Paper */}
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: '100%', opacity: 1 }}
                        exit={{ y: '150%', opacity: 0, transition: { duration: 0.5 } }}
                        transition={{
                            duration: 3,
                            ease: "linear",
                            steps: 10 // Stuttery movement like a dot matrix printer
                        }}
                        className="bg-white text-black p-4 font-mono text-[10px] md:text-xs shadow-xl relative mx-auto w-[90%] h-64 md:h-80 overflow-hidden border-x-2 border-dotted border-gray-300"
                    >
                        {/* Perforated edges */}
                        <div className="absolute left-0 top-0 bottom-0 w-4 border-r border-gray-200 flex flex-col justify-between py-2">
                            {[...Array(20)].map((_, i) => (
                                <div key={i} className="w-2 h-2 rounded-full bg-gray-800/10 mx-auto"></div>
                            ))}
                        </div>
                        <div className="absolute right-0 top-0 bottom-0 w-4 border-l border-gray-200 flex flex-col justify-between py-2">
                            {[...Array(20)].map((_, i) => (
                                <div key={i} className="w-2 h-2 rounded-full bg-gray-800/10 mx-auto"></div>
                            ))}
                        </div>

                        {/* Content Preview */}
                        <div className="pl-6 pr-6 opacity-70">
                            <div className="w-full h-4 bg-gray-900 mb-4"></div>
                            <div className="w-2/3 h-2 bg-gray-400 mb-2"></div>
                            <div className="w-full h-1 bg-gray-300 mb-1"></div>
                            <div className="w-full h-1 bg-gray-300 mb-1"></div>
                            <div className="w-3/4 h-1 bg-gray-300 mb-4"></div>

                            <div className="w-1/2 h-3 bg-gray-800 mb-2"></div>
                            <div className="space-y-1">
                                <div className="w-full h-1 bg-gray-300"></div>
                                <div className="w-full h-1 bg-gray-300"></div>
                                <div className="w-full h-1 bg-gray-300"></div>
                            </div>
                        </div>

                        {/* Printing Head Effect (Scanning Line) */}
                        <motion.div
                            animate={{ top: ["0%", "100%"] }}
                            transition={{ duration: 3, ease: "linear" }}
                            className="absolute left-0 right-0 h-1 bg-cyan-500/20 shadow-[0_0_10px_rgba(0,255,255,0.5)]"
                        />
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default FaxPrinter;
