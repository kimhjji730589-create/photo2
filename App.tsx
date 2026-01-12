
import React, { useState } from 'react';
import { Sparkles, Loader2, Camera, Instagram } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import ComparisonView from './components/ComparisonView';
import { transformToProfessionalPortrait } from './services/geminiService';
import { AppStatus, ImageData } from './types';

const App: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<ImageData | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (base64: string, mimeType: string) => {
    setSourceImage({ base64, mimeType });
    setResultImage(null);
    setStatus(AppStatus.IDLE);
  };

  const processImage = async () => {
    if (!sourceImage) return;
    setStatus(AppStatus.LOADING);
    setError(null);
    
    try {
      const result = await transformToProfessionalPortrait(sourceImage);
      setResultImage(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      setError("AI 변환 중 오류가 발생했습니다.");
      setStatus(AppStatus.ERROR);
    }
  };

  const reset = () => {
    setSourceImage(null);
    setResultImage(null);
    setStatus(AppStatus.IDLE);
  };

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans">
      {/* Instagram-style Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 h-14 flex items-center justify-between max-w-md mx-auto md:max-w-none md:px-12">
        <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
          <Camera className="w-6 h-6" />
          <h1 className="text-xl font-bold tracking-tight italic">AI Portrait</h1>
        </div>
        <div className="flex gap-4">
          <Instagram className="w-6 h-6" />
        </div>
      </nav>

      <main className="max-w-md mx-auto py-6 px-4 space-y-8">
        {status === AppStatus.IDLE || (status === AppStatus.ERROR && !resultImage) ? (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="px-2">
              <h2 className="text-2xl font-black mb-1">Make your vibe.</h2>
              <p className="text-gray-400 text-sm">스타트업 사무실 배경의 세련된 프로필로 변신하세요.</p>
            </div>

            <ImageUploader 
              onImageSelect={handleImageSelect} 
              previewUrl={sourceImage?.base64 || null}
              isLoading={status === AppStatus.LOADING}
            />

            {sourceImage && (
              <div className="px-2">
                <button 
                  onClick={processImage}
                  className="w-full py-4 bg-black text-white rounded-xl font-black text-lg shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-3"
                >
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  프로필 생성하기
                </button>
              </div>
            )}
            
            {error && <p className="text-center text-red-500 text-sm font-medium">{error}</p>}
          </div>
        ) : status === AppStatus.LOADING ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] animate-pulse">
            <div className="w-20 h-20 rounded-full border-4 border-gray-100 border-t-black animate-spin mb-6"></div>
            <p className="text-lg font-black tracking-tighter">분석 및 합성 중...</p>
            <p className="text-sm text-gray-400">IT 스타트업의 무드를 담는 중</p>
          </div>
        ) : status === AppStatus.SUCCESS && resultImage && sourceImage ? (
          <ComparisonView 
            original={sourceImage.base64} 
            result={resultImage} 
            onReset={reset}
          />
        ) : null}
      </main>

      {/* Mobile-style bottom info */}
      <footer className="py-12 text-center">
        <p className="text-[10px] font-bold text-gray-200 tracking-[0.2em] uppercase">Built with Gemini Nano Banana</p>
      </footer>
    </div>
  );
};

export default App;
