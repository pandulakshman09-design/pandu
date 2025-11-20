import React from 'react';
import { Download, RefreshCw, ExternalLink } from 'lucide-react';

interface ResultViewerProps {
  resultImage: string | null;
  isGenerating: boolean;
}

const ResultViewer: React.FC<ResultViewerProps> = ({ resultImage, isGenerating }) => {
  if (isGenerating) {
    return (
      <div className="w-full h-64 md:h-96 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center animate-pulse">
        <div className="w-16 h-16 rounded-full bg-zinc-800 animate-bounce mb-4 flex items-center justify-center">
           <RefreshCw className="animate-spin text-zinc-600" />
        </div>
        <p className="text-zinc-500 font-medium">Creating magic...</p>
        <p className="text-zinc-600 text-sm mt-2">This might take a few seconds</p>
      </div>
    );
  }

  if (!resultImage) {
    return (
      <div className="w-full h-64 md:h-96 rounded-xl bg-zinc-900/30 border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center text-zinc-600">
        <div className="p-4 rounded-full bg-zinc-900 mb-3">
          <ImageIconPlaceholder />
        </div>
        <p>Your masterpiece will appear here</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-64 md:h-96 bg-zinc-900 rounded-xl overflow-hidden border border-zinc-700 shadow-2xl group">
      <img 
        src={resultImage} 
        alt="Generated Result" 
        className="w-full h-full object-contain bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-zinc-950/50" 
      />
      
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
        <a 
          href={resultImage} 
          download="magic-background.png"
          className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-transform hover:scale-105 shadow-xl"
        >
          <Download size={20} />
          Download
        </a>
        <a 
          href={resultImage}
          target="_blank"
          rel="noreferrer"
          className="p-3 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors backdrop-blur-md border border-white/10"
          title="Open full size"
        >
          <ExternalLink size={20} />
        </a>
      </div>
      
      <div className="absolute top-3 left-3 px-3 py-1 bg-green-500/20 border border-green-500/30 backdrop-blur-md rounded-full">
         <span className="text-green-400 text-xs font-bold uppercase tracking-wider">Generated</span>
      </div>
    </div>
  );
};

const ImageIconPlaceholder = () => (
  <svg 
    className="w-8 h-8 opacity-50" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor"
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
    />
  </svg>
);

export default ResultViewer;