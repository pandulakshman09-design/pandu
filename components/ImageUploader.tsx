import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  selectedImage: string | null;
  onClear: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, selectedImage, onClear }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onImageSelected(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  }, []);

  if (selectedImage) {
    return (
      <div className="relative w-full h-64 md:h-96 bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 shadow-lg group">
        <img 
          src={selectedImage} 
          alt="Original" 
          className="w-full h-full object-contain" 
        />
        <div className="absolute top-2 right-2">
          <button 
            onClick={onClear}
            className="p-2 bg-black/50 hover:bg-red-500/80 text-white rounded-full backdrop-blur-sm transition-colors"
            title="Remove image"
          >
            <X size={20} />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-sm font-medium text-zinc-300">Original Image</p>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative w-full h-64 md:h-96 rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center cursor-pointer
        ${isDragging 
          ? 'border-blue-500 bg-blue-500/10' 
          : 'border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800/50 hover:border-zinc-600'
        }
      `}
    >
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleFileChange} 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      
      <div className="flex flex-col items-center gap-4 text-zinc-400 pointer-events-none">
        <div className={`p-4 rounded-full ${isDragging ? 'bg-blue-500/20 text-blue-400' : 'bg-zinc-800 text-zinc-500'}`}>
          {isDragging ? <ImageIcon size={32} /> : <Upload size={32} />}
        </div>
        <div className="text-center">
          <p className="text-lg font-medium text-zinc-300">Drop your image here</p>
          <p className="text-sm text-zinc-500 mt-1">or click to browse</p>
        </div>
        <p className="text-xs text-zinc-600 px-8 text-center">
          Supports JPG, PNG, WEBP
        </p>
      </div>
    </div>
  );
};

export default ImageUploader;