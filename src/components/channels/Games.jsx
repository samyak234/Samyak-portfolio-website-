import React, { useState, useEffect, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const GAME_SPEED = 150;

const SKILLS = [
    "HTML", "CSS", "JS", "REACT", "NODE", "GIT",
    "UI/UX", "API", "SQL", "MDB", "AWS", "NPM"
];

const Games = () => {
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [food, setFood] = useState({ x: 15, y: 10, skill: SKILLS[0] });
    const [direction, setDirection] = useState(INITIAL_DIRECTION);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);
    const [skillIndex, setSkillIndex] = useState(0);
    const gameContainerRef = useRef(null);

    // Responsive Canvas Handling
    const [dimensions, setDimensions] = useState({ width: 0, height: 0, cols: 20, rows: 20 });

    useEffect(() => {
        const updateDimensions = () => {
            if (gameContainerRef.current) {
                const { clientWidth, clientHeight } = gameContainerRef.current;
                const cols = Math.floor(clientWidth / GRID_SIZE);
                const rows = Math.floor(clientHeight / GRID_SIZE);
                setDimensions({ width: clientWidth, height: clientHeight, cols, rows });
            }
        };

        window.addEventListener('resize', updateDimensions);
        updateDimensions(); // Initial layout
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // Game Loop
    useEffect(() => {
        if (!gameStarted || gameOver || isPaused) return;

        const moveSnake = () => {
            setSnake(prevSnake => {
                const head = prevSnake[0];
                const newHead = { x: head.x + direction.x, y: head.y + direction.y };

                // Collision Detection (Walls)
                if (
                    newHead.x < 0 ||
                    newHead.x >= dimensions.cols ||
                    newHead.y < 0 ||
                    newHead.y >= dimensions.rows
                ) {
                    setGameOver(true);
                    return prevSnake;
                }

                // Collision Detection (Self)
                if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
                    setGameOver(true);
                    return prevSnake;
                }

                const newSnake = [newHead, ...prevSnake];

                // Eating Food
                if (newHead.x === food.x && newHead.y === food.y) {
                    setScore(prev => prev + 10);
                    // Spawn new food
                    let newFoodX, newFoodY;
                    do {
                        newFoodX = Math.floor(Math.random() * dimensions.cols);
                        newFoodY = Math.floor(Math.random() * dimensions.rows);
                    } while (newSnake.some(s => s.x === newFoodX && s.y === newFoodY)); // Prevent spawning on snake

                    const nextSkillIndex = (skillIndex + 1) % SKILLS.length;
                    setSkillIndex(nextSkillIndex);
                    setFood({ x: newFoodX, y: newFoodY, skill: SKILLS[nextSkillIndex] });
                } else {
                    newSnake.pop(); // Remove tail
                }

                return newSnake;
            });
        };

        const timer = setInterval(moveSnake, GAME_SPEED);
        return () => clearInterval(timer);
    }, [gameStarted, gameOver, isPaused, direction, food, skillIndex, dimensions]);

    const changeDirection = (newDir) => {
        const currentDir = directionRef.current;
        // Prevent reversing
        if (newDir.x !== 0 && currentDir.x !== 0) return;
        if (newDir.y !== 0 && currentDir.y !== 0) return;
        setDirection(newDir);
    };

    // Input Handling
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (optionsRef.current.gameOver || !optionsRef.current.gameStarted) {
                if (e.key === 'Enter') startGame();
                return;
            }

            switch (e.key) {
                case 'ArrowUp': changeDirection({ x: 0, y: -1 }); break;
                case 'ArrowDown': changeDirection({ x: 0, y: 1 }); break;
                case 'ArrowLeft': changeDirection({ x: -1, y: 0 }); break;
                case 'ArrowRight': changeDirection({ x: 1, y: 0 }); break;
                case 'Escape':
                case 'p':
                    setIsPaused(prev => !prev);
                    break;
                default: break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Refs for event listener access
    const directionRef = useRef(direction);
    const optionsRef = useRef({ gameOver, gameStarted });
    useEffect(() => { directionRef.current = direction; }, [direction]);
    useEffect(() => { optionsRef.current = { gameOver, gameStarted }; }, [gameOver, gameStarted]);

    const startGame = () => {
        setSnake(INITIAL_SNAKE);
        setFood({ x: 15, y: 10, skill: SKILLS[0] });
        setDirection(INITIAL_DIRECTION);
        setScore(0);
        setSkillIndex(0);
        setGameOver(false);
        setGameStarted(true);
        setIsPaused(false);
    };

    return (
        <div
            className="w-full h-full bg-[#0a0a0a] flex flex-col items-center justify-center font-mono relative overflow-hidden focus:outline-none select-none"
            ref={gameContainerRef}
            tabIndex="0"
        >
            {/* Retro Grid Background */}
            <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
                    backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`
                }}
            />

            {!gameStarted && !gameOver && (
                <div className="z-10 text-center animate-pulse relative">
                    <h1 className="text-4xl md:text-6xl text-[#4d4dff] font-bebas mb-4 retro-shadow tracking-widest">DEV SNAKE</h1>
                    <p className="text-gray-400 mb-8 tracking-widest text-sm md:text-base font-audiowide">COLLECT SKILLS TO GROW</p>
                    <button
                        onClick={startGame}
                        className="px-6 py-2 bg-[#4d4dff] text-white font-bold rounded-none hover:bg-[#3d3ddf] transition-colors border-2 border-white/20 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] active:translate-y-1 active:shadow-none"
                    >
                        START GAME
                    </button>
                    <div className="mt-8 text-xs text-gray-500 hidden md:block">
                        USE ARROW KEYS TO MOVE
                    </div>
                </div>
            )}

            {gameOver && (
                <div className="z-10 text-center bg-black/80 p-8 border-2 border-red-500 rounded-lg shadow-[0_0_20px_rgba(255,0,0,0.5)]">
                    <h2 className="text-3xl text-red-500 font-audiowide mb-2 glitch-text" data-text="SYSTEM FAILURE">SYSTEM FAILURE</h2>
                    <p className="text-white text-xl mb-6 font-mono">SCORE: {score}</p>
                    <button
                        onClick={startGame}
                        className="px-6 py-2 bg-red-600 text-white font-bold hover:bg-red-700 transition-colors border-2 border-white/20"
                    >
                        RETRY REBOOT
                    </button>
                </div>
            )}

            {gameStarted && (
                <>
                    {/* Game Info HUD */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between z-20 pointer-events-none text-xs md:text-sm">
                        <div className="bg-black/50 px-2 py-1 border border-[#4d4dff] text-[#4d4dff] shadow-[0_0_10px_rgba(77,77,255,0.3)]">
                            SCORE: {score.toString().padStart(4, '0')}
                        </div>
                        <div className="bg-black/50 px-2 py-1 border border-[#4d4dff] text-white/80">
                            TARGET: <span className="text-yellow-400 font-bold animate-pulse">{food.skill}</span>
                        </div>
                    </div>

                    {/* Game Board */}
                    <div className="relative w-full h-full">
                        {/* Food */}
                        <div
                            className="absolute w-4 h-4 md:w-5 md:h-5 bg-yellow-400 border border-yellow-200 shadow-[0_0_10px_yellow]"
                            style={{
                                left: food.x * GRID_SIZE,
                                top: food.y * GRID_SIZE,
                                width: GRID_SIZE - 2,
                                height: GRID_SIZE - 2,
                                transition: 'all 0.2s'
                            }}
                        >
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-yellow-300 font-bold whitespace-nowrap opacity-0 animate-[fade-in-out_1s_infinite]">
                                {food.skill}
                            </div>
                        </div>

                        {/* Snake */}
                        {snake.map((segment, i) => (
                            <div
                                key={i}
                                className={`absolute border border-black/30 ${i === 0 ? 'bg-[#4d4dff] z-10' : 'bg-[#6d6dff]/80'}`}
                                style={{
                                    left: segment.x * GRID_SIZE,
                                    top: segment.y * GRID_SIZE,
                                    width: GRID_SIZE - 1,
                                    height: GRID_SIZE - 1,
                                    borderRadius: i === 0 ? '2px' : '0'
                                }}
                            >
                                {i === 0 && (
                                    <>
                                        <div className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full"></div>
                                        <div className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full"></div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Mobile Touch Controls */}
                    <div className="md:hidden absolute bottom-8 right-8 z-30 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
                        <button
                            className="w-12 h-12 bg-white/10 rounded-full border border-white/20 flex items-center justify-center active:bg-white/30"
                            onClick={() => changeDirection({ x: 0, y: -1 })}
                        >▲</button>
                        <div className="flex gap-2">
                            <button
                                className="w-12 h-12 bg-white/10 rounded-full border border-white/20 flex items-center justify-center active:bg-white/30"
                                onClick={() => changeDirection({ x: -1, y: 0 })}
                            >◀</button>
                            <button
                                className="w-12 h-12 bg-white/10 rounded-full border border-white/20 flex items-center justify-center active:bg-white/30"
                                onClick={() => changeDirection({ x: 0, y: 1 })}
                            >▼</button>
                            <button
                                className="w-12 h-12 bg-white/10 rounded-full border border-white/20 flex items-center justify-center active:bg-white/30"
                                onClick={() => changeDirection({ x: 1, y: 0 })}
                            >▶</button>
                        </div>
                    </div>
                </>
            )}

            <style>{`
                @keyframes fade-in-out {
                    0%, 100% { opacity: 0; transform: translate(-50%, 0); }
                    50% { opacity: 1; transform: translate(-50%, -5px); }
                }
                .retro-shadow {
                    text-shadow: 2px 2px 0px #000080;
                }
            `}</style>
        </div>
    );
};

export default Games;
