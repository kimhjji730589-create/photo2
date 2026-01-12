
import React from 'react';
import { Download, RefreshCw, MoreHorizontal, Heart, MessageCircle, Send, Bookmark } from 'lucide-react';

interface ComparisonViewProps {
  original: string;
  result: string;
  onReset: () => void;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({ original, result, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = result;
    link.download = 'ai-startup-portrait.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white border border-gray-100 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px]">
            <div className="w-full h-full rounded-full bg-white p-[1px]">
              <img src={original} className="w-full h-full rounded-full object-cover" />
            </div>
          </div>
          <span className="text-sm font-bold">AI Studio Professional</span>
        </div>
        <MoreHorizontal className="w-5 h-5 text-gray-400" />
      </div>

      {/* Main Image */}
      <div className="aspect-square bg-gray-50 overflow-hidden relative group">
        <img src={result} alt="AI Transformation" className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-[10px] text-white font-bold tracking-widest uppercase">
          A-Cut
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-3 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Heart className="w-6 h-6 hover:text-red-500 cursor-pointer transition-colors" />
            <MessageCircle className="w-6 h-6 cursor-pointer" />
            <Send className="w-6 h-6 cursor-pointer" />
          </div>
          <Bookmark className="w-6 h-6 cursor-pointer" />
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-bold">좋아요 수천 개</p>
          <p className="text-sm">
            <span className="font-bold mr-2">ai_studio</span>
            스타트업 감성의 비즈니스 캐주얼 프로필 완성 🚀 #AI #Profile #StartupStyle
          </p>
        </div>

        <div className="pt-4 flex gap-2">
          <button 
            onClick={onReset}
            className="flex-1 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-100"
          >
            <RefreshCw className="w-4 h-4" /> 다시 만들기
          </button>
          <button 
            onClick={handleDownload}
            className="flex-[2] py-2 bg-black text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> 사진 저장하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComparisonView;
