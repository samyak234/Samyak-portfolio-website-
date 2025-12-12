import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
    {
        id: 1,
        title: "Indus University",
        institution: "College Student",
        period: "Present",
        description: "Pursuing degree in Computer Science. Active member of tech clubs.",
        gpa: "Status: Ongoing"
    },
    {
        id: 2,
        title: "St. Xavier's High School",
        institution: "Higher Secondary (HSC)",
        period: "Completed",
        description: "Foundation in Science and Mathematics.",
        gpa: "Status: Alumni"
    }
];

const experienceData = [];

const TimelineItem = ({ item, index, isLeft }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`flex flex-col md:flex-row items-start md:items-center justify-between w-full mb-8 relative ${isLeft ? 'md:flex-row-reverse' : ''}`}
        >
            <div className="hidden md:block w-5/12"></div>

            {/* Timeline Node */}
            <div className="absolute left-[2px] md:static z-20 flex items-center justify-center w-8 h-8 bg-black border-2 border-purple-400 rounded-full shadow-[0_0_10px_rgba(192,132,252,0.5)] md:transform md:translate-x-0">
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            </div>

            {/* Content Card */}
            <div className="w-full pl-12 md:pl-0 md:w-5/12">
                <div className="p-4 bg-black/40 border border-purple-400/30 rounded-lg backdrop-blur-sm hover:bg-purple-900/10 transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-purple-300 group-hover:text-purple-200 transition-colors">{item.title}</h3>
                        <span className="text-xs font-mono text-purple-400/80 border border-purple-400/30 px-2 py-0.5 rounded">{item.period}</span>
                    </div>
                    <h4 className="text-lg text-white/80 mb-2 font-mono">{item.institution || item.company}</h4>
                    <p className="text-sm text-gray-300 mb-3 font-sans leading-relaxed">{item.description}</p>

                    {item.gpa && (
                        <div className="text-xs font-mono text-green-400">
                            {item.gpa}
                        </div>
                    )}

                    {item.tech && (
                        <div className="flex flex-wrap gap-2 mt-2">
                            {item.tech.map((t, i) => (
                                <span key={i} className="text-[10px] px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded border border-purple-500/30">
                                    {t}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const Experience = () => {
    return (
        <div className="h-full w-full p-4 md:p-8 overflow-y-auto scrollbar-hide font-vt323">
            {/* Header */}
            <div className="mb-12 border-b-4 border-double border-purple-500/50 pb-4">
                <div className="flex items-end justify-between mb-2">
                    <h1 className="text-4xl md:text-6xl font-bebas text-purple-400 tracking-widest drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
                        CAREER LOG
                    </h1>
                    <div className="hidden md:block text-right">
                        <div className="text-xs text-purple-400/60 font-audiowide">DATABASE STATUS</div>
                        <div className="text-xl text-purple-400 font-bold animate-pulse font-audiowide">ACCESSED</div>
                    </div>
                </div>

                <div className="flex justify-between text-purple-300 text-sm font-mono bg-purple-900/20 p-1">
                    <span>PAGE 400</span>
                    <span>RECORDS RETRIEVED</span>
                    <span>{new Date().toLocaleDateString()}</span>
                </div>
            </div>

            <div className="relative max-w-4xl mx-auto">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-purple-900/30"></div>

                {/* Experience Section */}
                {experienceData.length > 0 && (
                    <div className="mb-16">
                        <div className="flex justify-center mb-12">
                            <div className="bg-black border-2 border-purple-500 px-6 py-2 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.3)] z-10">
                                <h2 className="text-2xl font-bold text-purple-400 tracking-wider">EXPERIENCE</h2>
                            </div>
                        </div>

                        {experienceData.map((item, index) => (
                            <TimelineItem key={`exp-${index}`} item={item} index={index} isLeft={index % 2 === 0} />
                        ))}
                    </div>
                )}

                {/* Education Section */}
                <div className="mb-12">
                    <div className="flex justify-center mb-12">
                        <div className="bg-black border-2 border-purple-500 px-6 py-2 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.3)] z-10">
                            <h2 className="text-2xl font-bold text-purple-400 tracking-wider">EDUCATION</h2>
                        </div>
                    </div>

                    {educationData.map((item, index) => (
                        <TimelineItem key={`edu-${index}`} item={item} index={index} isLeft={index % 2 !== 0} />
                    ))}
                </div>
            </div>

            {/* Footer Info */}
            <div className="text-center text-purple-500/40 text-xs mt-8 pb-4">
                *** END OF LOG ***
            </div>
        </div>
    );
};

export default Experience;
