import React, { useMemo } from "react";
import { BibleVerse } from "../types";
import { THEMES } from "../data/bibleData";
import { LucideIcon } from "./LucideIcon";

interface VerseCardProps {
  verse: BibleVerse;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onClick: (id: string) => void;
}

export const VerseCard: React.FC<VerseCardProps> = React.memo(({ 
  verse, 
  isFavorite, 
  onToggleFavorite, 
  onClick 
}) => {
  // Get theme objects for this verse to render badges
  const verseThemes = useMemo(() => {
    return (verse.themeIds ?? []).map(tid => THEMES.find(t => t.id === tid)).filter(Boolean);
  }, [verse.themeIds]);

  return (
    <div 
      onClick={() => onClick(verse.id)}
      className="bg-white p-5 rounded-2xl border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_16px_rgba(199,168,76,0.08)] hover:border-[#C9A84C] transition-all duration-300 cursor-pointer group flex flex-col justify-between"
      id={`verse-card-${verse.id}`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <span className="font-serif font-bold text-[#1C1C1E] text-sm tracking-wide group-hover:text-[#C9A84C] transition-colors">
            {verse.reference}
          </span>
          <button
            onClick={(e) => onToggleFavorite(verse.id, e)}
            className="p-1.5 rounded-full hover:bg-[#F5F2EA] transition duration-150 -mt-1 -mr-1"
            title={isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
          >
            <LucideIcon 
              name="Bookmark" 
              className={`w-4 h-4 transition duration-200 ${
                isFavorite 
                  ? "fill-[#C9A84C] text-[#C9A84C] scale-110" 
                  : "text-stone-400 hover:text-stone-600"
              }`} 
            />
          </button>
        </div>
        
        <p className="text-[#4A4A4A] text-sm leading-relaxed line-clamp-3">
          “{verse.text}”
        </p>
      </div>

      {verseThemes.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-3 mt-3 border-t border-[#E5E1D8]/60">
          {verseThemes.map(theme => {
            if (!theme) return null;
            return (
              <span 
                key={theme.id}
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F5F2EA] text-stone-600 border border-[#E5E1D8]/40`}
              >
                {theme.name}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
});

VerseCard.displayName = "VerseCard";
