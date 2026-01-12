
import React, { useRef } from 'react';
import { PlusSquare, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (base64: string, mimeType: string) => void;
  previewUrl: string | null;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, previewUrl, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto aspect-square bg-white border border-gray-100 shadow-sm overflow-hidden flex flex-col items-center justify-center relative">
      {previewUrl ? (
        <img 
          src={previewUrl} 
          alt="Preview" 
          className="w-full h-full object-cover"
        />
      ) : (
        <div 
          onClick={() => !isLoading && fileInputRef.current?.click()}
          className="flex flex-col items-center cursor-pointer group p-8"
        >
          <PlusSquare className="w-12 h-12 text-gray-300 group-hover:text-black transition-colors mb-3" strokeWidth={1.5} />
          <p className="text-sm font-medium text-gray-400 group-hover:text-black">사진을 선택해 주세요</p>
        </div>
      )}
      
      {previewUrl && !isLoading && (
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-4 right-4 bg-white/80 backdrop-blur shadow-md px-4 py-2 rounded-full text-xs font-bold border border-gray-100"
        >
          사진 교체
        </button>
      )}

      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
};

export default ImageUploader;
