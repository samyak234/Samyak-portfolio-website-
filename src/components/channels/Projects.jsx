import React from 'react';
import ProjectCard from './ProjectCard';

const projectsData = [
    {
        title: "VOYAGE AI",
        description: "AI-powered travel planner using React & Gemini. Generates personalized itineraries & interactive maps.",
        tech: ["React", "TypeScript", "Gemini API", "Leaflet"],
        links: { demo: "https://voyage-samyak.vercel.app/", code: "#" },
        image: null
    },
    {
        title: "RETRO PORTFOLIO",
        description: "A CRT-style portfolio website built with React and Tailwind CSS. Features channel switching and static effects.",
        tech: ["React", "Tailwind", "Vite"],
        links: { demo: "#", code: "#" }, // Demo is handled by onClick reload
        image: null
    },
    {
        title: "EXPENSE MANAGER API",
        description: "Architected a scalable RESTful API with Node.js & Express, featuring secure JWT authentication, optimized MongoDB aggregation for financial analytics, and custom middleware for data integrity.",
        tech: ["Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
        links: { demo: null, code: null },
        image: null
    },
    {
        title: "NEXUS PARSER",
        description: "Custom-built request body parsing library for Express.js. Engineered from scratch to handle complex payloads.",
        tech: ["Node.js", "Buffer API", "HTTP"],
        links: { demo: null, code: null },
        image: null
    }
];

const Projects = () => {
    return (
        <div className="h-full w-full p-4 md:p-8 overflow-y-auto scrollbar-hide bg-black text-[#e0e0e0]">
            {/* Teletext Header */}
            <div className="mb-8">
                <div className="bg-[#0000aa] text-white px-2 py-1 flex justify-between items-center font-mono text-sm mb-4 border-b-4 border-yellow-400">
                    <span>P100</span>
                    <span>CEEFAX 100 {new Date().toLocaleDateString()}</span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="w-4 h-12 bg-red-500 animate-pulse"></div>
                    <h1 className="text-5xl md:text-7xl font-bebas text-yellow-400 tracking-[0.2em] drop-shadow-[4px_4px_0_#ff0000]" style={{ textShadow: '4px 4px 0 #ff0000' }}>
                        PROJECTS
                    </h1>
                </div>

                <div className="w-full h-1 bg-gradient-to-r from-yellow-400 via-red-500 to-transparent mb-8"></div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                {projectsData.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </div>
    );
};

export default Projects;
