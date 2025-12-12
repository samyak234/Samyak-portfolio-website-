import React from 'react';
import { motion } from 'framer-motion';

const MobileRotationMessage = () => {
    return (
        <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center p-8 text-center overscroll-none touch-none">
            <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 90 }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 1,
                    ease: "easeInOut"
                }}
                className="w-24 h-16 border-4 border-yellow-500 rounded-lg mb-8 relative md:w-32 md:h-20"
            >
                {/* Screen content mockup */}
                <div className="absolute inset-2 bg-yellow-500/20 rounded-md"></div>
                {/* Home button mockup */}
                <div className="absolute right-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-yellow-500/50 rounded-full"></div>
            </motion.div>

            <h2 className="text-3xl font-bebas text-yellow-500 tracking-wider mb-4">
                PLEASE ROTATE DEVICE
            </h2>

            <p className="text-gray-400 font-mono text-sm max-w-xs">
                This retro experience is optimized for landscape mode. Please turn your device sideways to continue.
            </p>
        </div>
    );
};

export default MobileRotationMessage;
