import React from "react";
import { Theme } from "../types";
import { LucideIcon } from "./LucideIcon";

interface ThemeCardProps {
  theme: Theme;
  verseCount: number;
  onClick: (id: string) => void;
}

export const ThemeCard: React.FC<ThemeCardProps> = React.memo(({ 
  theme, 
  verseCount, 
  onClick 
}) => {
  return (
    <div
      onClick={() => onClick(theme.id)}
      className="bg-white p-5 rounded-2xl border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:border-[#C9A84C] transition-all duration-300 cursor-pointer flex flex-col justify-between group"
      id={`theme-card-${theme.id}`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className={`p-2.5 rounded-xl border border-[#E5E1D8]/60 bg-[#F5F2EA] transition-transform group-hover:scale-105 duration-300 text-[#C9A84C]`}>
            <LucideIcon name={theme.iconName} className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold text-[#1C1C1E] opacity-70 bg-[#F5F2EA] px-2.5 py-1 rounded-full border border-[#E5E1D8]/40">
            {verseCount} {verseCount === 1 ? "estudo" : "estudos"}
          </span>
        </div>

        <div>
          <h3 className="font-serif font-bold text-[#1C1C1E] text-base group-hover:text-[#C9A84C] transition-colors">
            {theme.name}
          </h3>
          <p className="text-[#4A4A4A] text-xs mt-1.5 leading-relaxed line-clamp-2">
            {theme.description}
          </p>
        </div>
      </div>

      <div className="flex items-center text-xs font-bold text-[#C9A84C] mt-4 pt-3 border-t border-[#E5E1D8]/40 group-hover:translate-x-1 transition-transform duration-200">
        Explorar tema <LucideIcon name="ArrowRight" className="w-3.5 h-3.5 ml-1" />
      </div>
    </div>
  );
});

ThemeCard.displayName = "ThemeCard";
