import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
    { name: "React", level: 9, color: "text-cyan-400" },
    { name: "Node.js", level: 8, color: "text-green-500" },
    { name: "TypeScript", level: 8, color: "text-blue-500" },
    { name: "JavaScript", level: 9, color: "text-yellow-400" },
    { name: "Python", level: 7, color: "text-blue-300" },
    { name: "CSS3", level: 9, color: "text-blue-500" },
    { name: "HTML5", level: 10, color: "text-orange-500" },
    { name: "SQL", level: 8, color: "text-blue-400" },
    { name: "MongoDB", level: 6, color: "text-green-400" },
    { name: "Git", level: 8, color: "text-red-500" },
];

const RetroProgressBar = ({ level, max = 10, color }) => {
    return (
        <div className="flex gap-1 w-full">
            {[...Array(max)].map((_, i) => (
                <div
                    key={i}
                    className={`flex-1 h-6 md:h-8 border-2 border-black/20 ${i < level ? `bg-current ${color} shadow-[0_0_5px_currentColor]` : "bg-gray-800/50"
                        }`}
                />
            ))}
        </div>
    );
};

const Skills = () => {
    return (
        <div className="h-full w-full p-4 md:p-8 overflow-y-auto scrollbar-hide">
            {/* Header */}
            <div className="mb-8 border-b-4 border-double border-crt-green/50 pb-4">
                <div className="flex items-end justify-between mb-2">
                    <h1 className="text-4xl md:text-6xl font-bebas text-yellow-400 tracking-widest drop-shadow-[4px_4px_0_rgba(255,0,0,1)]">
                        SKILLS
                    </h1>
                    <div className="hidden md:block text-right">
                        <div className="text-xs text-crt-green/60 font-audiowide">SYSTEM STATUS</div>
                        <div className="text-xl text-crt-green font-bold animate-pulse font-audiowide">OPTIMAL</div>
                    </div>
                </div>

                <div className="flex justify-between text-cyan-400 text-sm font-mono bg-blue-900/30 p-1">
                    <span>PAGE 300</span>
                    <span>ASSETS LOADED</span>
                    <span>{new Date().toLocaleDateString()}</span>
                </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 gap-8 pb-12">
                {skillsData.map((skill, index) => (
                    <div key={skill.name} className="flex flex-col gap-2 bg-black/20 p-4 border border-white/10 rounded-lg backdrop-blur-sm hover:bg-white/5 transition-colors">

                        {/* Skill Info */}
                        <div className="w-full">
                            <div className="flex justify-between items-end mb-2">
                                <h3 className={`text-2xl md:text-3xl font-bold tracking-wider ${skill.color} font-audiowide`}>
                                    {skill.name.toUpperCase()}
                                </h3>
                                <motion.span
                                    className="text-xl font-mono text-white/60"
                                    animate={{ y: [0, -4, 0] }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: index * 0.1
                                    }}
                                >
                                    LVL {skill.level < 10 ? `0${skill.level}` : skill.level}
                                </motion.span>
                            </div>

                            {/* Retro Progress Bar */}
                            <RetroProgressBar level={skill.level} color={skill.color} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Info */}
            <div className="text-center text-crt-green/40 text-xs mt-4 pb-4">
                *** END OF TRANSMISSION ***
            </div>
        </div>
    );
};

export default Skills;
