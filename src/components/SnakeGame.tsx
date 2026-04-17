import React, { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);

  const directionRef = useRef(direction);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point = { x: 0, y: 0 };
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Make sure food is not on snake
      // eslint-disable-next-line no-loop-func
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
    setFood(generateFood([{ x: 10, y: 10 }]));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && (isGameOver || !isPlaying)) {
        resetGame();
        return;
      }

      if (!isPlaying || isGameOver) return;

      const currentDir = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isGameOver, generateFood]);

  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check bounds collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail
        }

        return newSnake;
      });
    };

    const speed = Math.max(60, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [isPlaying, isGameOver, food, score, generateFood]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between items-center w-full mb-4 px-2">
        <h2 className="text-xl font-bold uppercase tracking-widest text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
          Neon Snake
        </h2>
        <div className="text-xl font-mono text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.8)]">
          SCORE: {score.toString().padStart(4, '0')}
        </div>
      </div>
      
      <div 
        className="relative bg-[#0a0a0a] border-2 border-cyan-500/50 shadow-[0_0_20px_rgba(34,211,238,0.15)] rounded-lg overflow-hidden"
        style={{
          width: `${GRID_SIZE * 20}px`,
          height: `${GRID_SIZE * 20}px`,
        }}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #0891b2 1px, transparent 1px), linear-gradient(to bottom, #0891b2 1px, transparent 1px)`,
            backgroundSize: `20px 20px`,
          }}
        />

        {/* Snake rendering */}
        {snake.map((segment, idx) => (
          <div
            key={idx}
            className={`absolute rounded-sm ${
              idx === 0 
                ? 'bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,1)] z-10' 
                : 'bg-cyan-500/80 shadow-[0_0_5px_rgba(6,182,212,0.8)]'
            }`}
            style={{
              left: `${segment.x * 20}px`,
              top: `${segment.y * 20}px`,
              width: '20px',
              height: '20px',
              transform: 'scale(0.9)',
            }}
          />
        ))}

        {/* Food rendering */}
        <div
          className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(217,70,239,1)] animate-pulse"
          style={{
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
            width: '20px',
            height: '20px',
            transform: 'scale(0.8)',
          }}
        />

        {/* Overlays */}
        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm z-20">
            <button 
              onClick={resetGame}
              className="px-6 py-3 border border-cyan-400 text-cyan-400 uppercase tracking-widest font-bold hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.8)] transition-all duration-300 rounded"
            >
              Start Game
            </button>
          </div>
        )}

        {isGameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm z-20">
            <div className="text-3xl font-bold uppercase text-red-500 mb-2 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">
              Game Over
            </div>
            <div className="text-xl text-white mb-6 font-mono">
              Final Score: {score}
            </div>
            <button 
              onClick={resetGame}
              className="px-6 py-3 border border-fuchsia-400 text-fuchsia-400 uppercase tracking-widest font-bold hover:bg-fuchsia-400 hover:text-black hover:shadow-[0_0_20px_rgba(232,121,249,0.8)] transition-all duration-300 rounded"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-sm text-neutral-500 font-mono text-center uppercase tracking-wider">
        Use WASD or Arrow Keys to move<br/>
        Spacebar to start/restart
      </div>
    </div>
  );
}
