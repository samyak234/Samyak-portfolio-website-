import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Antenna Signal Meter Component
const Contact = () => {
    const [copied, setCopied] = useState(false);

    const handleEmailClick = (e, email) => {
        e.preventDefault();
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        window.location.href = `mailto:${email}`;
    };

    const contactLinks = [
        {
            id: 'email',
            title: "EMAIL",
            value: "samyakmaherchandani4@gmail.com",
            color: "text-green-400",
            border: "border-green-500/50",
            hover: "hover:bg-green-500/10",
            shadow: "hover:shadow-[0_0_20px_rgba(74,222,128,0.2)]",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
            )
        },
        {
            id: 'linkedin',
            title: "LINKEDIN",
            value: "linkedin.com/in/samyak-maherchandani",
            href: "https://www.linkedin.com/in/samyak-maherchandani",
            color: "text-blue-400",
            border: "border-blue-500/50",
            hover: "hover:bg-blue-500/10",
            shadow: "hover:shadow-[0_0_20px_rgba(96,165,250,0.2)]",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                </svg>
            )
        },
        {
            id: 'github',
            title: "GITHUB",
            value: "github.com/samyak234",
            href: "https://github.com/samyak234",
            color: "text-purple-400",
            border: "border-purple-500/50",
            hover: "hover:bg-purple-500/10",
            shadow: "hover:shadow-[0_0_20px_rgba(192,132,252,0.2)]",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
            )
        },
        {
            id: 'x',
            title: "X",
            value: "@samyak_maher",
            href: "https://x.com/samyak_maher",
            color: "text-white",
            border: "border-white/50",
            hover: "hover:bg-white/10",
            shadow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
            )
        }
    ];

    return (
        <div className="h-full w-full p-4 md:p-8 overflow-y-auto scrollbar-hide font-vt323 flex flex-col items-center">
            {/* Header */}
            <div className="w-full max-w-4xl mb-12 border-b-4 border-double border-pink-500/50 pb-4 text-center">
                <h1 className="text-4xl md:text-6xl font-bebas text-pink-500 tracking-widest drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
                    COMMUNICATION
                </h1>
            </div>

            {/* Grid Container */}
            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
                {contactLinks.map((link) => (
                    <motion.div
                        key={link.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        onClick={(e) => link.id === 'email' ? handleEmailClick(e, link.value) : window.open(link.href, '_blank')}
                        className={`
                            relative group cursor-pointer 
                            h-48 md:h-56 p-6 
                            border-2 ${link.border} 
                            bg-black/60 backdrop-blur-md 
                            ${link.hover} ${link.shadow}
                            transition-all duration-300 transform hover:-translate-y-1
                            flex flex-col justify-between overflow-hidden
                        `}
                    >
                        {/* Corner Accents */}
                        <div className={`absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 ${link.border}`}></div>
                        <div className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 ${link.border}`}></div>
                        <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 ${link.border}`}></div>
                        <div className={`absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 ${link.border}`}></div>

                        {/* Top Section: Icon & Title */}
                        <div className="flex justify-between items-start">
                            <div className={`p-3 rounded-full border ${link.border} bg-black/50 ${link.color}`}>
                                {link.icon}
                            </div>
                            {link.id === 'email' && copied && (
                                <span className="bg-green-500 text-black text-xs font-bold px-2 py-1 rounded animate-pulse">
                                    COPIED!
                                </span>
                            )}
                            <div className={`text-3xl font-audiowide opacity-20 group-hover:opacity-40 transition-opacity ${link.color}`}>
                                0{contactLinks.indexOf(link) + 1}
                            </div>
                        </div>

                        {/* Middle Section: Label */}
                        <div>
                            <h3 className={`text-sm tracking-[0.2em] font-bold opacity-60 mb-2 ${link.color}`}>
                                {link.title}
                            </h3>
                            <div className={`text-lg md:text-xl font-bold tracking-wider break-all ${link.color} group-hover:drop-shadow-[0_0_5px_currentColor] transition-all`}>
                                {link.value}
                            </div>
                        </div>

                        {/* Bottom Section: Action Indicator */}
                        <div className={`flex items-center gap-2 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity ${link.color}`}>
                            <span className="animate-pulse">_</span>
                            {link.id === 'email' ? '[ CLICK TO COPY & SEND ]' : '[ ESTABLISH CONNECTION ]'}
                        </div>

                        {/* Animated Background Scanline */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:animate-[scan_2s_infinite] pointer-events-none"></div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Contact;
