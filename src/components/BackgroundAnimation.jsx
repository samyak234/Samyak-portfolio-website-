import React, { useState, useEffect, useRef } from 'react';
import marioImg from '../assets/mario.png';
import coinImg from '../assets/coin.png';

const MARIO_COUNT_PER_SIDE = 3;
const SPEED = 2.5;
const MARGIN_PCT = 0.25; // 25% of screen width on each side

const BackgroundAnimation = () => {
    const containerRef = useRef(null);
    const [gameState, setGameState] = useState({
        coin: { x: -100, y: -100, side: 'left' },
        marios: []
    });

    const stateRef = useRef({
        coin: { x: -100, y: -100, side: 'left' },
        marios: [],
        particles: []
    });

    const requestRef = useRef();

    useEffect(() => {
        if (!containerRef.current) return;
        const { clientWidth, clientHeight } = containerRef.current;


        const createMario = (side, i) => {
            const isLeft = side === 'left';
            const minX = isLeft ? 0 : clientWidth * (1 - MARGIN_PCT);
            const maxX = isLeft ? clientWidth * MARGIN_PCT : clientWidth;

            return {
                id: `${side}-${i}`,
                side,
                x: minX + Math.random() * (maxX - minX - 50),
                y: Math.random() * (clientHeight - 50),
                vx: (Math.random() - 0.5) * SPEED,
                vy: (Math.random() - 0.5) * SPEED,
                flip: false,
                rotation: 0,
                state: 'idle'
            };
        };

        const initialMarios = [
            ...Array.from({ length: MARIO_COUNT_PER_SIDE }).map((_, i) => createMario('left', i)),
            ...Array.from({ length: MARIO_COUNT_PER_SIDE }).map((_, i) => createMario('right', i))
        ];

        // Initial Coin
        const initialCoinSide = Math.random() < 0.5 ? 'left' : 'right';
        const minCoinX = initialCoinSide === 'left' ? 0 : clientWidth * (1 - MARGIN_PCT);
        const maxCoinX = initialCoinSide === 'left' ? clientWidth * MARGIN_PCT : clientWidth;

        stateRef.current = {
            coin: {
                x: minCoinX + Math.random() * (maxCoinX - minCoinX - 50),
                y: Math.random() * (clientHeight - 50),
                side: initialCoinSide
            },
            marios: initialMarios,
            particles: []
        };

        const animate = () => {
            if (!containerRef.current) return;
            const { clientWidth, clientHeight } = containerRef.current;
            const { coin, marios, particles } = stateRef.current;

            let newCoin = { ...coin };
            let newParticles = particles.filter(p => p.life > 0);

            // Update Marios
            const newMarios = marios.map(mario => {
                const isLeft = mario.side === 'left';
                const minX = isLeft ? 0 : clientWidth * (1 - MARGIN_PCT);
                const maxX = isLeft ? clientWidth * MARGIN_PCT : clientWidth;

                let newX = mario.x;
                let newY = mario.y;
                let newFlip = mario.flip;
                let newRotation = mario.rotation;
                let newVx = mario.vx;
                let newVy = mario.vy;

                // If coin is on my side, CHASE IT!
                if (mario.side === coin.side) {
                    const dx = coin.x - newX;
                    const dy = coin.y - newY;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // Catch Coin Logic
                    if (dist < 40) {
                        // Spawn new coin
                        const nextSide = Math.random() < 0.5 ? 'left' : 'right';
                        const nextMinX = nextSide === 'left' ? 0 : clientWidth * (1 - MARGIN_PCT);
                        const nextMaxX = nextSide === 'left' ? clientWidth * MARGIN_PCT : clientWidth;

                        newCoin = {
                            x: nextMinX + Math.random() * (nextMaxX - nextMinX - 50),
                            y: Math.random() * (clientHeight - 50),
                            side: nextSide
                        };

                        // Add sparkle particles
                        for (let i = 0; i < 5; i++) {
                            newParticles.push({
                                x: coin.x + 16,
                                y: coin.y + 16,
                                vx: (Math.random() - 0.5) * 10,
                                vy: (Math.random() - 0.5) * 10,
                                life: 1.0,
                                color: ['#FFD700', '#FFA500', '#FFFF00'][Math.floor(Math.random() * 3)]
                            });
                        }
                    } else {
                        // Move towards coin
                        const angle = Math.atan2(dy, dx);
                        newX += Math.cos(angle) * SPEED * 1.5; // Run faster to coin
                        newY += Math.sin(angle) * SPEED * 1.5;
                        newFlip = Math.cos(angle) < 0;
                        newRotation = Math.sin(Date.now() / 100) * 10; // Run wobble
                    }
                } else {
                    // IDLE / WANDER locally
                    newX += newVx;
                    newY += newVy;

                    // Bounce off walls of my zone
                    if (newX < minX || newX > maxX - 50) newVx *= -1;
                    if (newY < 0 || newY > clientHeight - 50) newVy *= -1;

                    // Randomly change direction occasionally
                    if (Math.random() < 0.02) {
                        newVx = (Math.random() - 0.5) * SPEED;
                        newVy = (Math.random() - 0.5) * SPEED;
                    }

                    newFlip = newVx < 0;
                    newRotation = 0; // Upright when idle

                    // Clamp
                    newX = Math.max(minX, Math.min(newX, maxX - 50));
                    newY = Math.max(0, Math.min(newY, clientHeight - 50));
                }

                return {
                    ...mario,
                    x: newX,
                    y: newY,
                    vx: newVx,
                    vy: newVy,
                    flip: newFlip,
                    rotation: newRotation
                };
            });

            // Update Particles
            newParticles = newParticles.map(p => ({
                ...p,
                x: p.x + p.vx,
                y: p.y + p.vy,
                life: p.life - 0.05
            }));

            stateRef.current = { coin: newCoin, marios: newMarios, particles: newParticles };
            setGameState({ coin: newCoin, marios: newMarios, particles: newParticles });

            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 50 }}>
            {/* Particles */}
            {gameState.particles && gameState.particles.map((p, i) => (
                <div
                    key={`p-${i}`}
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                        transform: `translate(${p.x}px, ${p.y}px)`,
                        backgroundColor: p.color,
                        opacity: p.life,
                        boxShadow: `0 0 4px ${p.color}`
                    }}
                />
            ))}

            {/* Coin */}
            <div
                className="absolute w-8 h-8"
                style={{
                    transform: `translate(${gameState.coin.x}px, ${gameState.coin.y}px)`,
                    transition: 'transform 0.1s linear' // Smooth interpolation
                }}
            >
                <img
                    src={coinImg}
                    alt="coin"
                    className="w-full h-full pixelated animate-pulse"
                    style={{ filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.5))' }}
                />
            </div>

            {/* Marios */}
            {gameState.marios.map(mario => (
                <div
                    key={mario.id}
                    className="absolute w-12 h-12"
                    style={{
                        transform: `translate(${mario.x}px, ${mario.y}px)`,
                        transition: 'transform 0.05s linear' // Very smooth updates
                    }}
                >
                    <img
                        src={marioImg}
                        alt="mario"
                        className="w-full h-full pixelated"
                        style={{
                            transform: `scaleX(${mario.flip ? -1 : 1}) rotate(${mario.rotation}deg)`,
                            animation: mario.side === gameState.coin.side ? 'run-bounce 0.2s infinite' : 'idle-bounce 1s infinite'
                        }}
                    />
                </div>
            ))}
            <style>{`
                @keyframes run-bounce {
                    0%, 100% { margin-top: 0; }
                    50% { margin-top: -4px; }
                }
                @keyframes idle-bounce {
                    0%, 100% { margin-top: 0; }
                    50% { margin-top: -2px; }
                }
             `}</style>
        </div>
    );
};

export default BackgroundAnimation;
