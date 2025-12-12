import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
    return (
        <div
            onClick={() => {
                if (project.title === "RETRO PORTFOLIO") {
                    window.location.reload();
                } else if (project.links.demo) {
                    window.open(project.links.demo, '_blank');
                }
            }}
            className={`flex flex-col h-full bg-black border-2 border-[#333] p-4 relative overflow-hidden transition-colors duration-300 ${(project.links.demo || project.links.code) ? 'group hover:border-[#4caf50]' : ''} ${project.links.demo ? 'cursor-pointer hover:bg-[#0a1a0a]' : ''}`}
        >
            {/* Normal Content Container that fades out on hover */}
            <div className="flex flex-col h-full transition-opacity duration-300 group-hover:opacity-10 pointer-events-none group-hover:pointer-events-none">
                {/* Header Bar */}
                <div className="flex justify-between items-center mb-3 border-b-2 border-[#333] pb-2 group-hover:border-[#4caf50] transition-colors">
                    <h3 className="text-xl md:text-2xl font-bold text-[#e0e0e0] uppercase tracking-widest group-hover:text-[#4caf50] group-hover:drop-shadow-[0_0_5px_rgba(76,175,80,0.8)] transition-all font-audiowide">
                        {project.title}
                    </h3>
                    <span className="text-xs font-mono text-[#666] group-hover:text-[#4caf50]">ID:0{index + 1}</span>
                </div>

                {/* Description */}
                <div className="flex-grow mb-4">
                    <p className="text-[#b0b0b0] font-mono text-sm leading-relaxed tracking-wide group-hover:text-[#dcedc8] transition-colors">
                        {project.description}
                    </p>
                </div>

                {/* Tech Stack */}
                <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((t, i) => (
                            <span key={i} className="text-[10px] uppercase font-bold text-[#888] bg-[#1a1a1a] px-2 py-1 border border-[#333] group-hover:border-[#4caf50] group-hover:text-[#4caf50] transition-colors">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>


            </div>

            {/* Hover Overlay - GO LIVE !! */}
            {(project.links.demo || project.links.code) && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/90 backdrop-blur-sm cursor-pointer">
                    <a
                        href={project.links.demo || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (project.title === "RETRO PORTFOLIO") window.location.reload();
                        }}
                        className="text-3xl md:text-4xl font-bebas text-yellow-400 tracking-widest hover:scale-110 transition-transform duration-300 text-center px-4 w-full block"
                        style={{ textShadow: '3px 3px 0 #ff0000' }}
                    >
                        GO LIVE !!
                    </a>
                </div>
            )}

            {/* Scanline Overlay (Subtle) - Keep always on top */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 pointer-events-none bg-[length:100%_4px,3px_100%]"></div>
        </div>
    );
};

export default ProjectCard;
