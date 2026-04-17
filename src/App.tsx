import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-neutral-200 font-sans selection:bg-fuchsia-500/30 overflow-x-hidden">
      {/* Ambient background glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <header className="w-full p-6 flex flex-col items-center justify-center relative z-10 border-b border-neutral-800/50 bg-neutral-950/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Gamepad2 className="w-8 h-8 text-fuchsia-500 drop-shadow-[0_0_8px_rgba(217,70,239,0.6)]" />
          <h1 className="text-3xl font-black uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-500 to-cyan-400 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
            Neon<span className="font-light">Arcade</span>
          </h1>
        </div>
        <p className="text-neutral-500 text-sm tracking-[0.2em] mt-1 font-mono uppercase">
          Retro Synth Edition
        </p>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-12 lg:gap-24 min-h-[calc(100vh-100px)]">
        
        {/* Left/Top side: Game */}
        <div className="flex-1 flex justify-center lg:justify-end w-full lg:w-auto">
          <SnakeGame />
        </div>

        {/* Right/Bottom side: Music Player Component */}
        <div className="flex-1 flex flex-col items-center lg:items-start w-full lg:w-auto pt-4 lg:pt-16">
          <div className="mb-6 text-center lg:text-left">
            <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-2">Soundtrack</h3>
            <p className="text-xs text-neutral-600 max-w-xs font-mono">
              Enhance your focus with these AI-generated synthwave tracks.
            </p>
          </div>
          
          <MusicPlayer />
        </div>

      </main>
    </div>
  );
}
