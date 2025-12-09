import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DuckIcon } from './components/DuckIcon';
import { SetupPanel } from './components/SetupPanel';
import { Fireworks } from './components/Fireworks';
import { Duck, GameStatus } from './types';
import { DUCK_COLORS, RACE_DISTANCE, WINNING_MESSAGES } from './constants';
import { Play, Pause, RotateCcw, Flag } from 'lucide-react';

export default function App() {
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.SETUP);
  const [playerNames, setPlayerNames] = useState<string[]>([]);
  const [ducks, setDucks] = useState<Duck[]>([]);
  const [winner, setWinner] = useState<Duck | null>(null);
  
  const requestRef = useRef<number>();
  const lastTimeRef = useRef<number>();

  // Initialize ducks from player names
  const initializeRace = () => {
    const newDucks: Duck[] = playerNames.map((name, index) => ({
      id: `duck-${index}`,
      name,
      progress: 0,
      speed: 0, // Current speed
      color: DUCK_COLORS[index % DUCK_COLORS.length],
      lane: index
    }));
    setDucks(newDucks);
    setWinner(null);
    setGameStatus(GameStatus.RACING);
  };

  // Game Loop
  const updateRace = useCallback((time: number) => {
    if (lastTimeRef.current !== undefined) {
      // const deltaTime = time - lastTimeRef.current; // Not strictly used for logic step but good for smoothness normalization if needed
      
      setDucks(prevDucks => {
        let raceFinished = false;
        let newWinner: Duck | null = null;

        const updatedDucks = prevDucks.map(duck => {
          if (duck.progress >= RACE_DISTANCE) return duck;

          // Randomize speed: Base speed + Burst chance
          // Simulates erratic duck movement
          const baseSpeed = 0.05 + Math.random() * 0.15; 
          const burst = Math.random() > 0.95 ? 0.5 : 0; 
          
          let newProgress = duck.progress + baseSpeed + burst;
          
          if (newProgress >= RACE_DISTANCE) {
            newProgress = RACE_DISTANCE;
            if (!winner && !raceFinished) {
              raceFinished = true;
              newWinner = { ...duck, progress: newProgress };
            }
          }

          return {
            ...duck,
            progress: newProgress,
            speed: baseSpeed + burst // visualize effort if needed
          };
        });

        if (newWinner) {
          setWinner(newWinner);
          setGameStatus(GameStatus.FINISHED);
        }

        return updatedDucks;
      });
    }
    
    lastTimeRef.current = time;
    if (gameStatus === GameStatus.RACING && !winner) { // Check winner inside state update to be safe, but here to stop loop
       requestRef.current = requestAnimationFrame(updateRace);
    }
  }, [gameStatus, winner]);

  useEffect(() => {
    if (gameStatus === GameStatus.RACING) {
      requestRef.current = requestAnimationFrame(updateRace);
    } else {
      lastTimeRef.current = undefined;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameStatus, updateRace]);

  const handlePauseResume = () => {
    setGameStatus(prev => prev === GameStatus.RACING ? GameStatus.PAUSED : GameStatus.RACING);
  };

  const handleReset = () => {
    setGameStatus(GameStatus.SETUP);
    setDucks([]);
    setWinner(null);
  };

  const handleReplay = () => {
    initializeRace();
  };

  return (
    <div className="min-h-screen bg-sky-300 overflow-hidden relative font-sans">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-sky-300 via-blue-400 to-blue-600 opacity-90"></div>
      
      {/* Clouds */}
      <div className="absolute top-10 left-10 text-white/40 animate-pulse delay-700">
         <svg width="100" height="60" viewBox="0 0 100 60" fill="currentColor"><path d="M10 40 Q25 20 40 40 T70 40 T90 40" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
      </div>
      <div className="absolute top-20 right-20 text-white/30 animate-pulse">
         <svg width="120" height="70" viewBox="0 0 120 70" fill="currentColor"><path d="M10 50 Q30 20 50 50 T80 50 T110 50" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        
        {/* Header */}
        {gameStatus !== GameStatus.SETUP && (
          <div className="flex justify-between items-center mb-6 bg-white/20 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/30">
             <h1 className="text-2xl font-bold text-white drop-shadow-md">🏆 Cuộc Đua Vịt</h1>
             <div className="flex gap-2">
                {gameStatus !== GameStatus.FINISHED && (
                   <button onClick={handlePauseResume} className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 p-3 rounded-xl font-bold shadow transition hover:scale-105">
                     {gameStatus === GameStatus.RACING ? <Pause /> : <Play />}
                   </button>
                )}
                <button onClick={handleReset} className="bg-white/80 hover:bg-white text-blue-600 p-3 rounded-xl font-bold shadow transition hover:scale-105" title="Chọn lại người chơi">
                  <RotateCcw />
                </button>
             </div>
          </div>
        )}

        {/* Setup Screen */}
        {gameStatus === GameStatus.SETUP && (
          <div className="flex-1 flex items-center justify-center">
            <SetupPanel playerNames={playerNames} setPlayerNames={setPlayerNames} onStart={initializeRace} />
          </div>
        )}

        {/* Race Track */}
        {(gameStatus === GameStatus.RACING || gameStatus === GameStatus.PAUSED || gameStatus === GameStatus.FINISHED) && (
          <div className="flex-1 bg-blue-500/30 backdrop-blur-sm rounded-3xl border-4 border-blue-400/50 relative overflow-hidden shadow-2xl flex flex-col justify-center">
            
            {/* Finish Line Rope */}
            <div className="absolute top-0 bottom-0 right-16 w-2 bg-red-500/50 z-0 flex flex-col justify-between items-center py-2 border-l-2 border-dashed border-white">
                 <div className="bg-checkered h-full w-4 absolute -right-2 opacity-50"></div>
                 <Flag className="text-red-600 absolute -top-6 -right-3 fill-red-600" size={32} />
                 <span className="text-white/80 font-bold rotate-90 whitespace-nowrap mt-20 text-xs tracking-widest">ĐÍCH ĐẾN</span>
            </div>

            <div className="flex flex-col w-full py-4 gap-4 overflow-y-auto max-h-[80vh]">
              {ducks.map((duck) => (
                <div key={duck.id} className="relative w-full h-16 sm:h-20 flex items-center">
                   
                   {/* Lane Marker */}
                   <div className="absolute inset-0 border-b border-blue-300/30 water-texture"></div>
                   
                   {/* Lane Number */}
                   <div className="absolute left-2 w-8 h-8 bg-blue-700/50 rounded-full flex items-center justify-center text-white font-bold text-sm border border-blue-300">
                     {duck.lane + 1}
                   </div>

                   {/* The Duck */}
                   <div 
                      className="absolute transition-transform duration-100 ease-linear flex flex-col items-center group z-10"
                      style={{ 
                        left: `calc(${duck.progress}% - 60px)`, 
                        marginLeft: '3rem', // Offset for start area
                        width: 'calc(100% - 6rem)' // Constrain width
                      }}
                   >
                      <div className="relative">
                        <DuckIcon 
                          color={duck.color} 
                          className="w-12 h-12 sm:w-16 sm:h-16 transform -scale-x-100 drop-shadow-lg" 
                          isMoving={gameStatus === GameStatus.RACING}
                        />
                        {/* Name Tag */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/90 px-2 py-0.5 rounded-md text-xs font-bold text-gray-700 whitespace-nowrap shadow-sm border border-gray-200">
                           {duck.name}
                        </div>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Winner Overlay */}
      {gameStatus === GameStatus.FINISHED && winner && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <Fireworks />
          <div className="bg-white rounded-[2rem] p-8 sm:p-12 text-center max-w-md w-full mx-4 shadow-2xl relative z-10 border-8 border-yellow-400 transform animate-bounce-in">
             
             {/* Crown Icon */}
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-6xl">
               👑
             </div>

             <h2 className="text-3xl font-bold text-yellow-600 mb-2 uppercase tracking-wide">Người Chiến Thắng</h2>
             
             <div className="my-8">
               <DuckIcon color={winner.color} className="w-32 h-32 mx-auto transform -scale-x-100" />
               <div className="text-4xl sm:text-5xl font-extrabold text-blue-600 mt-4 drop-shadow-sm font-sans">
                 {winner.name}
               </div>
             </div>

             <p className="text-xl text-gray-500 font-medium mb-8 italic">
               "{WINNING_MESSAGES[Math.floor(Math.random() * WINNING_MESSAGES.length)]}"
             </p>

             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <button 
                  onClick={handleReplay} 
                  className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform transition hover:scale-105 flex items-center justify-center gap-2"
                >
                  <RotateCcw size={20} /> Đua Lại
               </button>
               <button 
                  onClick={handleReset} 
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-xl shadow transform transition hover:scale-105"
                >
                  Về Trang Chủ
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}