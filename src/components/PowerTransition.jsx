import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTV } from '../context/TVContext';

const PowerTransition = ({ children }) => {
    const { isPowerOn } = useTV();

    // CRT Animation Variants - Restored Realistic Sequence
    const crtVariants = {
        initial: {
            scaleX: 0,
            scaleY: 0.005,
            opacity: 0,
            filter: 'brightness(1.5) contrast(1.5)',
        },
        turnOn: {
            scaleX: [0, 1, 1], // Expand width first (Dot -> Line)
            scaleY: [0.005, 0.005, 1], // Then expand height (Line -> Full Screen)
            opacity: 1,
            filter: 'brightness(1) contrast(1)',
            transition: {
                duration: 0.6,
                times: [0, 0.4, 1], // Timing for the sequence
                ease: "easeInOut"
            }
        },
        turnOff: {
            scaleY: [1, 0.005, 0.005], // Collapse height first
            scaleX: [1, 1, 0], // Then collapse width
            opacity: [1, 1, 0],
            filter: 'brightness(1.5) contrast(1.5)',
            transition: {
                duration: 0.5,
                times: [0, 0.6, 1],
                ease: "easeInOut"
            }
        }
    };

    return (
        <AnimatePresence mode="wait">
            {isPowerOn && (
                <motion.div
                    key="crt-screen"
                    className="w-full h-full relative overflow-hidden bg-black"
                    variants={crtVariants}
                    initial="initial"
                    animate="turnOn"
                    exit="turnOff"
                    style={{ transformOrigin: 'center' }}
                >
                    {/* Content Container */}
                    <motion.div
                        className="w-full h-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { delay: 0.3, duration: 0.2 } }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    >
                        {children}
                    </motion.div>

                    {/* Subtle Flash Overlay - Adds pop without washing out */}
                    <motion.div
                        className="absolute inset-0 bg-white pointer-events-none z-50"
                        initial={{ opacity: 0.8 }}
                        animate={{ opacity: 0, transition: { delay: 0.3, duration: 0.2, ease: "easeOut" } }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PowerTransition;
