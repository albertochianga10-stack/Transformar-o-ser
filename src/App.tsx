import React, { useState, useMemo, useCallback } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { THEMES, VERSES } from "./data/bibleData";
import { VerseCard } from "./components/VerseCard";
import { ThemeCard } from "./components/ThemeCard";
import { VerseStudyView } from "./components/VerseStudyView";
import { LucideIcon } from "./components/LucideIcon";

export default function App() {
  return (
    <ErrorBoundary>
      <BibleStudyApp />
    </ErrorBoundary>
  );
}

function BibleStudyApp() {
  // Navigation states
  const [activeTab, setActiveTab] = useState<"home" | "bible" | "themes" | "favorites">("home");
  const [selectedVerseId, setSelectedVerseId] = useState<string | null>(null);
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);

  // Search & interaction states
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [biblePaginationLimit, setBiblePaginationLimit] = useState<number>(10);

  // Highlighted verse of the day: rotates daily based on total verses length safely
  const verseOfTheDay = useMemo(() => {
    const total = VERSES.length ?? 30;
    const day = new Date().getDate();
    const index = day % total;
    return VERSES[index] ?? VERSES[0];
  }, []);

  // Safe search function - guaranteed never to throw an error (returns empty array if failed)
  const searchResults = useMemo(() => {
    try {
      const query = (searchQuery ?? "").trim().toLowerCase();
      if (!query) return [];

      return VERSES.filter((v) => {
        const matchesRef = (v.reference ?? "").toLowerCase().includes(query);
        const matchesText = (v.text ?? "").toLowerCase().includes(query);
        const matchesBook = (v.book ?? "").toLowerCase().includes(query);
        
        // Find if associated theme matches the search query
        const matchesTheme = (v.themeIds ?? []).some((tid) => {
          const th = THEMES.find((t) => t.id === tid);
          return (th?.name ?? "").toLowerCase().includes(query);
        });

        return matchesRef || matchesText || matchesBook || matchesTheme;
      });
    } catch (error) {
      console.error("Erro na busca de versículos:", error);
      return []; // Return empty array safely as per requirement
    }
  }, [searchQuery]);

  // Toggle favorite helper with useCallback
  const handleToggleFavorite = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card clicks
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((favId) => favId !== id);
      } else {
        return [...prev, id];
      }
    });
  }, []);

  // Reset states safely on tab change
  const handleTabChange = useCallback((tab: "home" | "bible" | "themes" | "favorites") => {
    setActiveTab(tab);
    setSelectedVerseId(null);
    setSelectedThemeId(null);
    setSearchQuery("");
    setBiblePaginationLimit(10); // Reset pagination
  }, []);

  // Open a theme directly from any screen
  const handleSelectTheme = useCallback((themeId: string) => {
    setSelectedThemeId(themeId);
    setSelectedVerseId(null); // Close study view
    setActiveTab("themes");
  }, []);

  // Filter themes in grid: curated list of 4 themes for home
  const curatedThemes = useMemo(() => {
    return THEMES.slice(0, 4);
  }, []);

  // Return verses belonging to a selected theme
  const selectedTheme = useMemo(() => {
    if (!selectedThemeId) return null;
    return THEMES.find((t) => t.id === selectedThemeId) ?? null;
  }, [selectedThemeId]);

  const selectedThemeVerses = useMemo(() => {
    if (!selectedThemeId) return [];
    return VERSES.filter((v) => (v.themeIds ?? []).includes(selectedThemeId));
  }, [selectedThemeId]);

  // List of favorited verses
  const favoritedVersesList = useMemo(() => {
    return VERSES.filter((v) => favorites.includes(v.id));
  }, [favorites]);

  // Paginated Bible verses list to fulfill "NUNCA usar listas longas renderizadas de uma vez — usar paginação ou 'mostrar mais'"
  const paginatedBibleVerses = useMemo(() => {
    return VERSES.slice(0, biblePaginationLimit);
  }, [biblePaginationLimit]);

  const showMoreBibleVerses = useCallback(() => {
    setBiblePaginationLimit((prev) => prev + 10);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F2EA] flex items-center justify-center font-sans">
      {/* Target dimensions for 360px to 430px wide screens to mimic a native app perfectly */}
      <div className="w-full max-w-md bg-[#FAF8F4] min-h-screen shadow-2xl relative flex flex-col border-x border-[#E5E1D8] text-[#1C1C1E] select-none">
        
        {/* App Title Header */}
        <header className="px-5 py-4 pt-6 bg-white border-b border-[#E5E1D8] flex items-center justify-between sticky top-0 z-20 shadow-[0_1px_8px_rgba(0,0,0,0.01)]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#C9A84C] rounded-xl flex items-center justify-center shadow-sm text-white font-bold text-lg">
              📖
            </div>
            <div>
              <h1 className="font-serif font-bold text-base text-[#1C1C1E] leading-none uppercase tracking-wide">Logos</h1>
              <span className="text-[9px] text-[#C9A84C] font-bold uppercase tracking-wider">Estudo Bíblico</span>
            </div>
          </div>

          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="text-xs font-bold text-[#C9A84C] bg-[#F5F2EA] hover:bg-[#E5E1D8] px-3 py-1 rounded-full border border-[#E5E1D8] transition"
            >
              Limpar busca
            </button>
          )}
        </header>

        {/* Dynamic Study Note View Overlay (active study takes precedence) */}
        {selectedVerseId ? (
          <VerseStudyView
            verseId={selectedVerseId}
            isFavorite={favorites.includes(selectedVerseId)}
            onToggleFavorite={handleToggleFavorite}
            onBack={() => setSelectedVerseId(null)}
            onSelectVerse={(id) => setSelectedVerseId(id)}
          />
        ) : (
          /* Main Tab-based Views container */
          <main className="flex-1 flex flex-col overflow-y-auto -webkit-overflow-scrolling-touch pb-24">
            
            {/* SEARCH OVERLAY LIST (Triggers if search text is typed) */}
            {searchQuery.trim().length > 0 ? (
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <h2 className="text-sm font-serif font-bold text-stone-800">
                    Resultado da busca ({searchResults.length})
                  </h2>
                  <span className="text-xs text-stone-400">Termo: &quot;{searchQuery}&quot;</span>
                </div>

                {searchResults.length === 0 ? (
                  <div className="text-center py-12 px-6 bg-stone-50/50 border border-stone-100 rounded-2xl space-y-3">
                    <span className="text-3xl">🔍</span>
                    <p className="text-stone-500 text-sm font-medium">
                      Nenhum versículo encontrado para sua pesquisa.
                    </p>
                    <p className="text-stone-400 text-xs px-4">
                      Tente pesquisar por termos mais simples como &quot;Amor&quot;, &quot;Fé&quot;, &quot;Paz&quot; ou livros da Bíblia.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {/* Safe rendering limit to protect screen size and RAM, showing max 12 in search result */}
                    {searchResults.slice(0, 12).map((verse) => (
                      <VerseCard
                        key={verse.id}
                        verse={verse}
                        isFavorite={favorites.includes(verse.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onClick={setSelectedVerseId}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* TAB CONTENTS */
              <>
                {/* 1. TELA INICIAL (Home Tab) */}
                {activeTab === "home" && (
                  <div className="p-5 space-y-6">
                    {/* Welcome Header */}
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl font-bold text-[#1C1C1E]">Olá, bem-vindo</h2>
                      <p className="text-[#4A4A4A] text-xs font-medium">Alimente sua alma hoje com sabedoria e reflexão.</p>
                    </div>

                    {/* Versículo do dia (exibido com destaque visual) */}
                    <div 
                      onClick={() => setSelectedVerseId(verseOfTheDay.id)}
                      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#C9A84C] to-[#B89336] p-7 text-white shadow-lg cursor-pointer group hover:scale-[1.01] transition-all duration-300"
                    >
                      <div className="relative z-10">
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-2.5 block">Versículo do Dia</span>
                        <h2 className="text-xl font-serif leading-tight mb-4">
                          “{verseOfTheDay.text}”
                        </h2>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold opacity-95">{verseOfTheDay.reference}</span>
                          <div className="flex items-center text-xs font-bold space-x-1 bg-white/15 px-3 py-1.5 rounded-xl backdrop-blur-sm group-hover:bg-white/25 transition">
                            <span>Estudar</span>
                            <LucideIcon name="ArrowRight" className="w-3.5 h-3.5 ml-0.5" />
                          </div>
                        </div>
                      </div>
                      <div className="absolute -right-8 -bottom-8 opacity-10 text-white pointer-events-none">
                        <LucideIcon name="Compass" size={130} />
                      </div>
                    </div>

                    {/* Barra de busca para pesquisar versículos ou temas */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
                        <LucideIcon name="Search" className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        placeholder="Buscar versículo, tema, livro..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-[#F5F2EA] border-none rounded-full text-sm focus:ring-2 focus:ring-[#C9A84C] focus:outline-none placeholder-stone-400 font-medium transition"
                      />
                    </div>

                    {/* Bento Grid: Temas em Destaque */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-lg font-bold text-[#1C1C1E]">Temas em Destaque</h3>
                        <button 
                          onClick={() => handleTabChange("themes")}
                          className="text-xs font-bold text-[#C9A84C] hover:text-[#B89336] transition"
                        >
                          Ver todos ({THEMES.length})
                        </button>
                      </div>

                      {/* TRUE BENTO GRID LAYOUT */}
                      <div className="grid grid-cols-2 gap-3.5">
                        
                        {/* Bento Box 1: Larger featured theme (Paz Interior/Paz) */}
                        <div 
                          onClick={() => handleSelectTheme("paz")}
                          className="col-span-2 bg-white p-5 rounded-2xl border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col justify-between cursor-pointer hover:border-[#C9A84C] transition-all duration-300 group"
                        >
                          <div>
                            <div className="w-10 h-10 bg-[#E8F4FD]/70 rounded-full flex items-center justify-center mb-3 text-[#C9A84C] border border-[#E5E1D8]/40">
                              <span className="text-xl">🕊️</span>
                            </div>
                            <h4 className="font-bold text-sm text-[#1C1C1E] group-hover:text-[#C9A84C] transition-colors">
                              Paz Interior
                            </h4>
                            <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                              Encontre calmaria e serenidade em meio às tempestades da vida moderna.
                            </p>
                          </div>
                          <div className="flex justify-between items-center mt-4 pt-3 border-t border-[#E5E1D8]/40">
                            <span className="text-[10px] font-semibold text-stone-400">12 Estudos Dirigidos</span>
                            <span className="text-[10px] font-bold text-[#C9A84C] flex items-center gap-0.5">
                              Explorar <LucideIcon name="ArrowRight" className="w-3 h-3" />
                            </span>
                          </div>
                        </div>

                        {/* Bento Box 2: Esperança (Colored background) */}
                        <div 
                          onClick={() => handleSelectTheme("esperanca")}
                          className="bg-[#F4EFE6] p-5 rounded-2xl border border-[#E5E1D8] flex flex-col justify-between cursor-pointer hover:border-[#C9A84C] hover:shadow-sm transition-all duration-300 group"
                        >
                          <span className="text-2xl text-[#C9A84C]">⚓</span>
                          <div className="mt-4">
                            <h4 className="font-bold text-sm text-[#1C1C1E] group-hover:text-[#C9A84C] transition-colors">Esperança</h4>
                            <p className="text-[10px] font-bold text-stone-500 mt-0.5">8 Estudos</p>
                          </div>
                        </div>

                        {/* Bento Box 3: Fé (White Background) */}
                        <div 
                          onClick={() => handleSelectTheme("fe")}
                          className="bg-white p-5 rounded-2xl border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col justify-between cursor-pointer hover:border-[#C9A84C] hover:shadow-sm transition-all duration-300 group"
                        >
                          <span className="text-2xl text-[#C9A84C]">🛡️</span>
                          <div className="mt-4">
                            <h4 className="font-bold text-sm text-[#1C1C1E] group-hover:text-[#C9A84C] transition-colors">Fé</h4>
                            <p className="text-[10px] font-bold text-stone-400 mt-0.5">10 Estudos</p>
                          </div>
                        </div>

                        {/* Bento Box 4: Perdão (White Background) */}
                        <div 
                          onClick={() => handleSelectTheme("perdao")}
                          className="bg-white p-5 rounded-2xl border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col justify-between cursor-pointer hover:border-[#C9A84C] hover:shadow-sm transition-all duration-300 group"
                        >
                          <span className="text-2xl text-[#C9A84C]">🤝</span>
                          <div className="mt-4">
                            <h4 className="font-bold text-sm text-[#1C1C1E] group-hover:text-[#C9A84C] transition-colors">Perdão</h4>
                            <p className="text-[10px] font-bold text-stone-400 mt-0.5">15 Estudos</p>
                          </div>
                        </div>

                        {/* Bento Box 5: Amor (Tinted golden background) */}
                        <div 
                          onClick={() => handleSelectTheme("amor")}
                          className="bg-[#C9A84C10] p-5 rounded-2xl border border-[#C9A84C40] flex flex-col justify-between cursor-pointer hover:border-[#C9A84C] hover:shadow-sm transition-all duration-300 group"
                        >
                          <span className="text-2xl text-[#C9A84C]">❤️</span>
                          <div className="mt-4">
                            <h4 className="font-bold text-sm text-[#B89336] group-hover:text-[#C9A84C] transition-colors">Amor</h4>
                            <p className="text-[10px] font-bold text-[#B89336] mt-0.5">12 Estudos</p>
                          </div>
                        </div>

                        {/* Bento Box 6: Favoritos Recentes (High-contrast dark card) */}
                        <div 
                          onClick={() => handleTabChange("favorites")}
                          className="col-span-2 bg-[#1C1C1E] text-white p-5 rounded-2xl shadow-inner cursor-pointer hover:bg-stone-900 transition-all duration-300 group"
                        >
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="text-xs uppercase tracking-wider font-bold text-white/95 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              Favoritos Recentes
                            </h4>
                            <span className="text-[10px] font-bold text-[#C9A84C] group-hover:underline">Ver tudo ({favorites.length})</span>
                          </div>
                          <div className="space-y-3">
                            {favoritedVersesList.length > 0 ? (
                              favoritedVersesList.slice(0, 2).map((fav, idx) => (
                                <div key={fav.id} className="flex items-start gap-3">
                                  <div className={`w-1 h-7 rounded-full shrink-0 ${idx === 0 ? "bg-[#C9A84C]" : "bg-stone-600"}`}></div>
                                  <p className="text-[11px] font-serif leading-relaxed italic line-clamp-2 text-stone-200">
                                    “{fav.text}” — <span className="text-[#C9A84C] font-sans font-semibold not-italic text-[10px]">{fav.reference}</span>
                                  </p>
                                </div>
                              ))
                            ) : (
                              <>
                                <div className="flex items-start gap-3">
                                  <div className="w-1 h-7 bg-[#C9A84C] rounded-full shrink-0"></div>
                                  <p className="text-[11px] font-serif leading-relaxed italic text-stone-300">
                                    “O Senhor é o meu pastor, nada me faltará.” — <span className="text-[#C9A84C] font-sans font-semibold not-italic text-[10px]">Salmos 23:1</span>
                                  </p>
                                </div>
                                <div className="flex items-start gap-3">
                                  <div className="w-1 h-7 bg-stone-600 rounded-full shrink-0"></div>
                                  <p className="text-[11px] font-serif leading-relaxed italic text-stone-400">
                                    “Posso todas as coisas naquele que me fortalece.” — <span className="text-stone-500 font-sans font-semibold not-italic text-[10px]">Filipenses 4:13</span>
                                  </p>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Curated quick list: Versículos mais lidos */}
                    <div className="space-y-4 pt-2">
                      <h3 className="font-serif text-lg font-bold text-[#1C1C1E]">Estudos Recomendados</h3>
                      <div className="grid grid-cols-1 gap-3.5">
                        {/* We pick 3 curated verses for quick loading */}
                        {VERSES.slice(10, 13).map((verse) => (
                          <VerseCard
                            key={verse.id}
                            verse={verse}
                            isFavorite={favorites.includes(verse.id)}
                            onToggleFavorite={handleToggleFavorite}
                            onClick={setSelectedVerseId}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. LEITURA DE BÍBLIA (Bible Tab) */}
                {activeTab === "bible" && (
                  <div className="p-5 space-y-5">
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl font-bold text-[#1C1C1E]">Navegar pela Bíblia</h2>
                      <p className="text-stone-500 text-xs">Exibindo versículos repletos de promessas de fé e sabedoria.</p>
                    </div>

                    {/* Bible search input */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
                        <LucideIcon name="Search" className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        placeholder="Buscar nesta lista..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-[#F5F2EA] border-none rounded-full text-sm focus:ring-2 focus:ring-[#C9A84C] focus:outline-none placeholder-stone-400 font-medium transition"
                      />
                    </div>

                    {/* Verses grid with pagination support to meet performance rules */}
                    <div className="grid grid-cols-1 gap-4">
                      {paginatedBibleVerses.map((verse) => (
                        <VerseCard
                          key={verse.id}
                          verse={verse}
                          isFavorite={favorites.includes(verse.id)}
                          onToggleFavorite={handleToggleFavorite}
                          onClick={setSelectedVerseId}
                        />
                      ))}
                    </div>

                    {/* Show more button (never renders entire long list at once) */}
                    {biblePaginationLimit < VERSES.length && (
                      <div className="pt-3">
                        <button
                          onClick={showMoreBibleVerses}
                          className="w-full py-3.5 bg-white hover:bg-[#F5F2EA] text-[#C9A84C] font-bold text-xs rounded-xl border border-[#E5E1D8] shadow-sm transition flex items-center justify-center space-x-1.5"
                        >
                          <span>Mostrar mais versículos</span>
                          <LucideIcon name="ArrowRight" className="w-3.5 h-3.5 rotate-90" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. TEMAS ESPIRITUAIS (Themes Tab) */}
                {activeTab === "themes" && (
                  <div className="p-5 space-y-5">
                    {selectedThemeId && selectedTheme ? (
                      /* Subview: Theme detail page */
                      <div className="space-y-5">
                        {/* Header to back to themes main */}
                        <button
                          onClick={() => setSelectedThemeId(null)}
                          className="flex items-center space-x-1.5 text-stone-500 hover:text-stone-800 transition duration-150 py-1"
                        >
                          <LucideIcon name="ChevronLeft" className="w-5 h-5" />
                          <span className="text-sm font-medium">Todos os Temas</span>
                        </button>

                        {/* Theme summary board */}
                        <div className={`p-6 rounded-2xl border border-[#E5E1D8] bg-[#F4EFE6] shadow-sm space-y-3`}>
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-white rounded-xl border border-[#E5E1D8] shadow-sm text-[#C9A84C]">
                              <LucideIcon name={selectedTheme.iconName} className="w-5 h-5" />
                            </div>
                            <h2 className="font-serif font-extrabold text-lg tracking-tight text-[#1C1C1E]">
                              Tema: {selectedTheme.name}
                            </h2>
                          </div>
                          
                          <p className="text-xs leading-relaxed text-stone-700">
                            {selectedTheme.description}
                          </p>

                          {/* Fundamento bíblico */}
                          <div className="bg-white/90 p-4 rounded-xl border border-[#E5E1D8]/60 text-xs space-y-1">
                            <span className="font-bold text-stone-800 uppercase tracking-wider block">
                              Fundamento Bíblico
                            </span>
                            <p className="text-stone-600 italic leading-relaxed">
                              {selectedTheme.foundation}
                            </p>
                          </div>
                        </div>

                        {/* Theme verse lists */}
                        <div className="space-y-3.5">
                          <h3 className="font-serif font-bold text-base text-[#1C1C1E]">
                            Versículos sobre {selectedTheme.name}
                          </h3>

                          {selectedThemeVerses.length === 0 ? (
                            <p className="text-xs text-stone-400">Nenhum versículo associado a este tema.</p>
                          ) : (
                            <div className="grid grid-cols-1 gap-4">
                              {selectedThemeVerses.map((verse) => (
                                <VerseCard
                                  key={verse.id}
                                  verse={verse}
                                  isFavorite={favorites.includes(verse.id)}
                                  onToggleFavorite={handleToggleFavorite}
                                  onClick={setSelectedVerseId}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      /* Main list of 10 spiritual themes */
                      <div className="space-y-5">
                        <div className="space-y-1">
                          <h2 className="font-serif text-2xl font-bold text-[#1C1C1E]">Temas Espirituais</h2>
                          <p className="text-stone-500 text-xs">Selecione uma área espiritual para estudar com profundidade bíblica.</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                          {THEMES.map((theme) => {
                            const verseCount = VERSES.filter((v) => (v.themeIds ?? []).includes(theme.id)).length;
                            return (
                              <div
                                key={theme.id}
                                onClick={() => setSelectedThemeId(theme.id)}
                                className="bg-white p-4 rounded-2xl border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-[#C9A84C] transition-all duration-200 cursor-pointer flex items-center space-x-4 group"
                              >
                                <div className={`p-3 rounded-xl border border-[#E5E1D8]/60 bg-[#F5F2EA] text-[#C9A84C] shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                                  <LucideIcon name={theme.iconName} className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0 space-y-0.5">
                                  <div className="flex items-center justify-between">
                                    <h3 className="font-serif font-bold text-[#1C1C1E] text-[15px] group-hover:text-[#C9A84C] transition-colors">
                                      {theme.name}
                                    </h3>
                                    <span className="text-[10px] text-stone-400 font-semibold bg-stone-50 px-2 py-0.5 rounded-md border border-stone-100">
                                      {verseCount} itens
                                    </span>
                                  </div>
                                  <p className="text-stone-500 text-xs leading-relaxed line-clamp-1">
                                    {theme.description}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. FAVORITOS (Favorites Tab) */}
                {activeTab === "favorites" && (
                  <div className="p-5 space-y-5">
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl font-bold text-[#1C1C1E]">Seus Favoritos</h2>
                      <p className="text-stone-500 text-xs">Os versículos salvos em memória para reflexão e releitura rápida.</p>
                    </div>

                    {favoritedVersesList.length === 0 ? (
                      <div className="text-center py-16 px-6 bg-white border border-[#E5E1D8] rounded-2xl space-y-4 shadow-sm">
                        <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center mx-auto text-xl">
                          ⭐
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-[#1C1C1E] text-sm font-bold">Nenhum favorito salvo ainda.</p>
                          <p className="text-stone-400 text-xs px-6 leading-relaxed">
                            Navegue pelas abas Início, Bíblia ou Temas e clique no ícone de marcador para salvar seus versículos de destaque!
                          </p>
                        </div>
                        <button
                          onClick={() => handleTabChange("home")}
                          className="px-5 py-2.5 bg-[#C9A84C] hover:bg-[#B89336] text-white font-bold text-xs rounded-xl shadow-sm transition"
                        >
                          Explorar início
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4">
                        {favoritedVersesList.map((verse) => (
                          <div key={verse.id} className="relative group">
                            <VerseCard
                              verse={verse}
                              isFavorite={true}
                              onToggleFavorite={handleToggleFavorite}
                              onClick={setSelectedVerseId}
                            />
                            
                            {/* Fast removal button helper to ensure outstanding usability */}
                            <button
                              onClick={(e) => handleToggleFavorite(verse.id, e)}
                              className="absolute top-4 right-12 bg-stone-50 hover:bg-red-50 text-stone-400 hover:text-red-500 p-1.5 rounded-full border border-stone-100 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                              title="Remover dos favoritos"
                            >
                              <LucideIcon name="X" className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

          </main>
        )}

        {/* Status Bar */}
        <footer className="h-8 px-5 flex items-center justify-between text-[9px] border-t border-[#E5E1D8] bg-white text-stone-500 absolute bottom-[80px] inset-x-0 z-25 shrink-0 select-none">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Luz Bíblica
            </span>
            <span>•</span>
            <span>Sincronizado via IA</span>
          </div>
          <div className="flex items-center gap-2 font-bold text-stone-700">
            <span>PT-BR</span>
            <span>•</span>
            <span>ATIVO</span>
          </div>
        </footer>

        {/* Bottom Tab Bar Navigation (Fixed Bottom) */}
        <nav className="absolute bottom-0 inset-x-0 bg-white border-t border-[#E5E1D8] h-20 px-4 grid grid-cols-4 items-center z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.01)]">
          <button
            onClick={() => handleTabChange("home")}
            className={`flex flex-col items-center justify-center space-y-1 h-full border-t-2 transition duration-200 ${
              activeTab === "home" 
                ? "border-[#C9A84C] text-[#C9A84C] font-bold" 
                : "border-transparent text-stone-400 hover:text-stone-600"
            }`}
          >
            <LucideIcon name="Home" className="w-5 h-5" />
            <span className="text-[10px] tracking-wide uppercase">Início</span>
          </button>

          <button
            onClick={() => handleTabChange("bible")}
            className={`flex flex-col items-center justify-center space-y-1 h-full border-t-2 transition duration-200 ${
              activeTab === "bible" 
                ? "border-[#C9A84C] text-[#C9A84C] font-bold" 
                : "border-transparent text-stone-400 hover:text-stone-600"
            }`}
          >
            <LucideIcon name="BookOpen" className="w-5 h-5" />
            <span className="text-[10px] tracking-wide uppercase">Bíblia</span>
          </button>

          <button
            onClick={() => handleTabChange("themes")}
            className={`flex flex-col items-center justify-center space-y-1 h-full border-t-2 transition duration-200 ${
              activeTab === "themes" 
                ? "border-[#C9A84C] text-[#C9A84C] font-bold" 
                : "border-transparent text-stone-400 hover:text-stone-600"
            }`}
          >
            <LucideIcon name="Compass" className="w-5 h-5" />
            <span className="text-[10px] tracking-wide uppercase">Temas</span>
          </button>

          <button
            onClick={() => handleTabChange("favorites")}
            className={`flex flex-col items-center justify-center space-y-1 h-full border-t-2 transition duration-200 ${
              activeTab === "favorites" 
                ? "border-[#C9A84C] text-[#C9A84C] font-bold" 
                : "border-transparent text-stone-400 hover:text-stone-600"
            }`}
          >
            <LucideIcon name="Star" className="w-5 h-5" />
            <span className="text-[10px] tracking-wide uppercase">Favoritos</span>
          </button>
        </nav>

      </div>
    </div>
  );
}
