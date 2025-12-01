import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { generateCrypticTeaser } from '../services/geminiService';
import { HintState } from '../types';

interface TeaserGeneratorProps {
  lang: 'en' | 'ar' | 'fr';
  translations: {
    interceptSignal: string;
    decoding: string;
    refresh: string;
    error: string;
  };
}

export const TeaserGenerator: React.FC<TeaserGeneratorProps> = ({ lang, translations }) => {
  const [hint, setHint] = useState<HintState>({
    text: "",
    isLoading: false,
    error: null
  });

  const handleGenerate = async () => {
    setHint(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const text = await generateCrypticTeaser(lang);
      setHint({ text, isLoading: false, error: null });
    } catch (e) {
      setHint({ text: "", isLoading: false, error: translations.error });
    }
  };

  return (
    <div className="mt-8 flex flex-col items-center gap-4 min-h-[80px]">
      {!hint.text && !hint.isLoading && (
        <button 
          onClick={handleGenerate}
          className="group flex items-center gap-2 px-4 py-2 text-sm font-medium text-purple-800 bg-purple-100/50 rounded-full hover:bg-purple-100 transition-all border border-purple-200 hover:border-purple-300 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-purple-600 group-hover:text-purple-800 transition-colors" />
          <span>{translations.interceptSignal}</span>
        </button>
      )}

      {hint.isLoading && (
        <div className="flex items-center gap-2 text-purple-700 animate-pulse text-sm">
          <Sparkles className="w-4 h-4 animate-spin" />
          <span>{translations.decoding}</span>
        </div>
      )}

      {hint.text && (
        <div className="max-w-md text-center animate-fade-in px-6">
          <p className="text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-indigo-800 italic">
            "{hint.text}"
          </p>
          <button 
            onClick={handleGenerate}
            className="mt-2 text-xs text-stone-500 hover:text-stone-800 underline underline-offset-2 transition-colors"
          >
            {translations.refresh}
          </button>
        </div>
      )}
    </div>
  );
};