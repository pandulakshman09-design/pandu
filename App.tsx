import React, { useState } from 'react';
import { Sparkles, Github, AlertCircle } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import BackgroundControls from './components/BackgroundControls';
import ResultViewer from './components/ResultViewer';
import { changeBackground } from './services/geminiService';
import { AppState } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (base64: string) => {
    setOriginalImage(base64);
    setGeneratedImage(null);
    setError(null);
    setAppState(AppState.READY_TO_GENERATE);
  };

  const handleClear = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setPrompt('');
    setError(null);
    setAppState(AppState.IDLE);
  };

  const handleGenerate = async () => {
    if (!originalImage || !prompt) return;

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const result = await changeBackground(originalImage, prompt);
      setGeneratedImage(result);
      setAppState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
      setAppState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-black text-zinc-200">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-lg shadow-blue-500/20">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
              Background<span className="font-light">Magic</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
               How it works
            </a>
             <div className="h-4 w-px bg-zinc-800" />
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
              <Github size={20} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Transport your photos anywhere.
          </h2>
          <p className="text-zinc-400 text-lg">
            Upload an image, describe a new scene, and let AI seamlessly replace the background while keeping your subjects perfect.
          </p>
        </div>

        {error && (
          <div className="max-w-4xl mx-auto mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
            <AlertCircle className="text-red-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-red-400 font-medium">Generation Failed</h3>
              <p className="text-red-400/80 text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Input */}
          <div className="lg:col-span-7 space-y-6">
             {/* Images Container */}
             <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Original Image</h3>
                    {originalImage && (
                       <span className="text-xs text-green-500 font-medium flex items-center gap-1">
                         Uploaded Successfully
                       </span>
                    )}
                  </div>
                  <ImageUploader 
                    onImageSelected={handleImageSelected} 
                    selectedImage={originalImage}
                    onClear={handleClear}
                  />
                </div>

                {/* Result (Shown below original on mobile, or if generated) */}
                <div className={`transition-all duration-500 ${generatedImage ? 'opacity-100 translate-y-0' : 'opacity-50'}`}>
                   <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">AI Generated Result</h3>
                  </div>
                  <ResultViewer 
                    resultImage={generatedImage} 
                    isGenerating={appState === AppState.GENERATING} 
                  />
                </div>
             </div>
          </div>

          {/* Right Column: Controls */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-zinc-950/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 shadow-xl">
              <BackgroundControls 
                prompt={prompt}
                setPrompt={setPrompt}
                onGenerate={handleGenerate}
                isGenerating={appState === AppState.GENERATING}
                isDisabled={!originalImage}
              />
              
              <div className="mt-6 pt-6 border-t border-zinc-800 text-xs text-zinc-500 text-center leading-relaxed">
                <p>Powered by Google Gemini 2.5 Flash Image.</p>
                <p>Results may vary. For best results, use images with clear subjects and good lighting.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;