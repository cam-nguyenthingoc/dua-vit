import React, { useState } from 'react';
import { Sparkles, Plus, Trash2, Play } from 'lucide-react';
import { MAX_PLAYERS } from '../constants';
import { generateFunnyNames } from '../services/geminiService';

interface SetupPanelProps {
  playerNames: string[];
  setPlayerNames: React.Dispatch<React.SetStateAction<string[]>>;
  onStart: () => void;
}

export const SetupPanel: React.FC<SetupPanelProps> = ({ playerNames, setPlayerNames, onStart }) => {
  const [newName, setNewName] = useState('');
  const [isLoadingNames, setIsLoadingNames] = useState(false);

  const addPlayer = () => {
    if (newName.trim() && playerNames.length < MAX_PLAYERS) {
      setPlayerNames([...playerNames, newName.trim()]);
      setNewName('');
    }
  };

  const removePlayer = (index: number) => {
    const newNames = [...playerNames];
    newNames.splice(index, 1);
    setPlayerNames(newNames);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addPlayer();
    }
  };

  const handleAutoFill = async () => {
    setIsLoadingNames(true);
    const slotsNeeded = MAX_PLAYERS - playerNames.length;
    if (slotsNeeded > 0) {
      const names = await generateFunnyNames(slotsNeeded);
      setPlayerNames([...playerNames, ...names]);
    }
    setIsLoadingNames(false);
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-2xl w-full mx-auto border-4 border-yellow-300">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">🏁 Đăng Ký Đua Vịt 🏁</h1>
        <p className="text-gray-600">Thêm tối đa {MAX_PLAYERS} người chơi để bắt đầu cuộc đua!</p>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Nhập tên người chơi..."
          className="flex-1 px-4 py-3 rounded-xl border-2 border-blue-200 focus:border-blue-500 focus:outline-none text-lg"
          disabled={playerNames.length >= MAX_PLAYERS}
        />
        <button
          onClick={addPlayer}
          disabled={!newName.trim() || playerNames.length >= MAX_PLAYERS}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Plus size={24} /> Thêm
        </button>
      </div>

      <div className="mb-6">
        <button
          onClick={handleAutoFill}
          disabled={isLoadingNames || playerNames.length >= MAX_PLAYERS}
          className="text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-2 text-sm ml-1 transition-colors"
        >
          {isLoadingNames ? (
            <span className="animate-spin">✨</span>
          ) : (
            <Sparkles size={16} />
          )}
          Nhờ AI gợi ý tên vui nhộn
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {playerNames.map((name, index) => (
          <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-xl border border-blue-100 animate-fade-in">
            <span className="font-bold text-gray-700 truncate px-2">#{index + 1} {name}</span>
            <button
              onClick={() => removePlayer(index)}
              className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {playerNames.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-400 italic border-2 border-dashed border-gray-200 rounded-xl">
            Chưa có người chơi nào...
          </div>
        )}
      </div>

      <div className="text-center">
        <button
          onClick={onStart}
          disabled={playerNames.length < 2}
          className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 text-xl font-bold px-12 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed flex items-center gap-3 mx-auto"
        >
          <Play fill="currentColor" /> BẮT ĐẦU ĐUA!
        </button>
        {playerNames.length < 2 && (
          <p className="text-red-400 text-sm mt-3">Cần ít nhất 2 người chơi để bắt đầu.</p>
        )}
      </div>
    </div>
  );
};