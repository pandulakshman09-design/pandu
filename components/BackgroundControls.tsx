import React from 'react';
import { Wand2, Palmtree, Building2, Mountain, Sofa, Stars } from 'lucide-react';
import { PresetBackground } from '../types';

interface BackgroundControlsProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  isDisabled: boolean;
}

const PRESETS: PresetBackground[] = [
  { id: 'beach', label: 'Beach Paradise', prompt: 'a sunny tropical beach with turquoise water and white sand, photorealistic, 8k', icon: 'Palmtree' },
  { id: 'city', label: 'Cyberpunk City', prompt: 'a futuristic cyberpunk city street at night with neon lights and rain, highly detailed', icon: 'Building2' },
  { id: 'nature', label: 'Misty Forest', prompt: 'a serene ancient forest with morning mist and sunbeams breaking through trees, cinematic lighting', icon: 'Mountain' },
  { id: 'studio', label: 'Modern Studio', prompt: 'a clean modern minimalist photography studio with soft white lighting, professional look', icon: 'Sofa' },
  { id: 'space', label: 'Cosmic Space', prompt: 'deep space with colorful nebula and distant stars, sci-fi background', icon: 'Stars' },
];

const BackgroundControls: React.FC<BackgroundControlsProps> = ({ 
  prompt, 
  setPrompt, 
  onGenerate, 
  isGenerating,
  isDisabled
}) => {
  
  const handlePresetClick = (presetPrompt: string) => {
    setPrompt(presetPrompt);
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="space-y-3">
        <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">
          Select a Theme
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handlePresetClick(preset.prompt)}
              className={`
                flex flex-col items-center justify-center p-3 rounded-lg border transition-all duration-200
                ${prompt === preset.prompt 
                  ? 'bg-blue-600/20 border-blue-500 text-blue-200' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
                }
              `}
              disabled={isGenerating}
            >
              {getIcon(preset.icon)}
              <span className="mt-2 text-xs font-medium">{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">
          Or Describe Your Own
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="E.g., A magical library with flying books..."
          className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-zinc-200 placeholder-zinc-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
          disabled={isGenerating}
        />
      </div>

      <button
        onClick={onGenerate}
        disabled={isDisabled || isGenerating || !prompt.trim()}
        className={`
          mt-auto w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg
          ${isDisabled || !prompt.trim() 
            ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-900/20 hover:shadow-blue-900/40 hover:-translate-y-0.5'
          }
        `}
      >
        {isGenerating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Designing...</span>
          </>
        ) : (
          <>
            <Wand2 size={20} />
            <span>Swap Background</span>
          </>
        )}
      </button>
    </div>
  );
};

function getIcon(name?: string) {
  switch (name) {
    case 'Palmtree': return <Palmtree size={20} />;
    case 'Building2': return <Building2 size={20} />;
    case 'Mountain': return <Mountain size={20} />;
    case 'Sofa': return <Sofa size={20} />;
    case 'Stars': return <Stars size={20} />;
    default: return <Wand2 size={20} />;
  }
}

export default BackgroundControls;