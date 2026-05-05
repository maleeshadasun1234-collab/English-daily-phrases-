/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { INITIAL_SENTENCES, Sentence } from "./data";
import LiquidNavbar from "./components/LiquidNavbar";
import TopicNavbar from "./components/TopicNavbar";
import SentenceCard from "./components/SentenceCard";
import AddAddSentenceModal from "./components/AddSentenceModal";
import ExerciseMode from "./components/ExerciseMode";
import { Sparkles, Library, Plus, WifiOff, Zap, MessageSquare, Activity, Target, Repeat } from "lucide-react";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState<"home" | "profile" | "exercise">("home");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sentences, setSentences] = useState<Sentence[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [filterCategory, setFilterCategory] = useState<Sentence["category"] | "All">("All");
  const [filterComplexity, setFilterComplexity] = useState<Sentence["complexity"] | "All">("All");
  const [showFilters, setShowFilters] = useState(false);

  const topics = [
    { name: "Daily Rituals", index: 22 },
    { name: "Personal Care", index: 29 },
    { name: "Social Fluency", index: 36 },
    { name: "Proper Etiquette", index: 43 },
    { name: "Order & Discipline", index: 49 },
    { name: "Conversational Ease", index: 56 },
    { name: "Dressing & Attire", index: 63 },
    { name: "Laundry Care", index: 69 },
    { name: "Good Manners", index: 77 },
    { name: "Home Maintenance", index: 87 },
    { name: "Phrasal Verbs (PASS)", index: 98 },
    { name: "Daily Conversations", index: 107 },
    { name: "Body Sensations", index: 117 },
    { name: "Social Reactions", index: 126 },
    { name: "Action Verbs", index: 136 },
    { name: "Phrasal Verbs (COME)", index: 143 },
    { name: "Daily Casual", index: 152 },
  ];

  const scrollToTopic = (index: number) => {
    const element = document.getElementById(`section-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  useEffect(() => {
    // Online/Offline listeners
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load favorites
    const savedFavs = localStorage.getItem("sinhala-english-favs");
    if (savedFavs) setFavorites(JSON.parse(savedFavs));

    // Load custom sentences + initial
    const savedSentences = localStorage.getItem("sinhala-english-custom-sent");
    if (savedSentences) {
      const custom = JSON.parse(savedSentences).map((s: Sentence) => ({
        ...s,
        isUserAdded: true
      }));
      setSentences([...INITIAL_SENTENCES, ...custom]);
    } else {
      setSentences(INITIAL_SENTENCES);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Sync state to local storage whenever it changes
  useEffect(() => {
    if (sentences.length > 0) {
      const customOnly = sentences.filter(s => s.id.startsWith("custom-"));
      localStorage.setItem("sinhala-english-custom-sent", JSON.stringify(customOnly));
    }
  }, [sentences]);

  useEffect(() => {
    localStorage.setItem("sinhala-english-favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const handleAddSentence = (newSent: Omit<Sentence, "id">) => {
    const isDuplicate = sentences.some(
      s => s.english.toLowerCase().trim() === newSent.english.toLowerCase().trim()
    );

    if (isDuplicate) {
      alert("This sentence already exists in your codex!");
      return false;
    }

    const fullSent: Sentence = {
      ...newSent,
      id: `custom-${Date.now()}`,
      isUserAdded: true
    };
    setSentences(prev => [...prev, fullSent]);
    return true;
  };

  const handleDeleteSentence = (id: string) => {
    setSentences(prev => prev.filter(s => s.id !== id));
    setFavorites(prev => prev.filter(fid => fid !== id));
  };

  const filteredSentences = useMemo(() => {
    let list = activeView === "profile" 
      ? sentences.filter(s => favorites.includes(s.id))
      : sentences;

    if (filterCategory !== "All") {
      list = list.filter(s => s.category === filterCategory);
    }

    if (filterComplexity !== "All") {
      list = list.filter(s => s.complexity === filterComplexity);
    }

    return list.filter(
      (s) =>
        s.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.sinhala.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, activeView, favorites, sentences, filterCategory, filterComplexity]);

  return (
    <div className="relative min-h-screen pb-32 overflow-x-hidden selection:bg-stone-800 selection:text-white">
      {/* Ambient Liquid Background - Absolute for scroll movement */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 bg-[#f7f3ed]">
        <motion.div 
          animate={{ 
            x: [0, 20, -10, 0], 
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.95, 1]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-[5%] left-[-10%] w-[600px] h-[600px] bg-blue-100/30 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            x: [0, -15, 25, 0], 
            y: [0, 40, -20, 0],
            scale: [1, 0.9, 1.1, 1]
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-amber-100/30 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            x: [0, 30, -20, 0], 
            y: [0, -50, 40, 0],
            scale: [1, 1.05, 0.95, 1]
          }}
          transition={{ 
            duration: 22, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-[60%] left-[10%] w-[700px] h-[700px] bg-stone-100/40 blur-[130px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            x: [0, -20, 10, 0], 
            y: [0, 20, -30, 0],
            scale: [1, 1.15, 0.85, 1]
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-[85%] right-0 w-[400px] h-[400px] bg-amber-50/40 blur-[100px] rounded-full" 
        />
      </div>

      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] bg-stone-900/90 backdrop-blur-md text-white py-2 px-6 rounded-full flex items-center justify-center gap-3 text-[10px] uppercase font-bold tracking-[0.2em] shadow-2xl border border-white/10"
          >
            <WifiOff className="w-3.5 h-3.5 text-amber-400" />
            Offline Mode Active
          </motion.div>
        )}
      </AnimatePresence>

      <header className="pt-16 px-6 max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-10 h-10 bg-stone-800 rounded-lg flex items-center justify-center text-white font-serif italic text-xl">D</div>
            <h1 className="font-serif text-lg font-bold tracking-tight text-stone-800">Codex Daily</h1>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-stone-800 leading-tight"
          >
            Daily <span className="italic">Insight</span>
          </motion.h2>
          <p className="text-stone-500 text-sm mt-2 font-light max-w-md">
            Mastering the art of communication, one sentence at a time.
          </p>
        </div>
        
        <div className="text-right hidden md:block">
          <p className="text-[10px] font-mono opacity-40 tracking-[0.2em] uppercase">
            {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' . ')}
          </p>
        </div>
      </header>

      {activeView === "home" && !searchQuery && !showFilters && (
        <TopicNavbar topics={topics} onTopicClick={scrollToTopic} />
      )}

      <main className="mt-16 px-6 max-w-5xl mx-auto">
        <div className="flex border-b border-stone-200/30 mb-8 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setActiveView("home")}
            className={`px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-b-2 ${activeView === "home" ? "border-stone-800 text-stone-800" : "border-transparent text-stone-400"}`}
          >
            Explore
          </button>
          <button 
            onClick={() => setActiveView("profile")}
            className={`px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-b-2 ${activeView === "profile" ? "border-stone-800 text-stone-800" : "border-transparent text-stone-400"}`}
          >
            Favorites {favorites.length > 0 && `(${favorites.length})`}
          </button>
          <button 
            onClick={() => setActiveView("exercise")}
            className={`px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-b-2 ${activeView === "exercise" ? "border-stone-800 text-stone-800" : "border-transparent text-stone-400"}`}
          >
            Exercise
          </button>
        </div>

        <AnimatePresence>
          {showFilters && activeView !== "exercise" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="p-8 rounded-[2rem] bg-stone-900 shadow-2xl space-y-8 relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-stone-800 rounded-full -mr-16 -mt-16 opacity-50" />
                
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="flex-1 space-y-4">
                    <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-stone-500">Category</h4>
                    <div className="flex flex-wrap gap-2">
                      {["All", "Casual", "Formal", "Idiom", "Daily"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setFilterCategory(cat as any)}
                          className={`px-5 py-2.5 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all border ${
                            filterCategory === cat
                              ? "bg-amber-400 text-stone-900 border-amber-400 shadow-lg shadow-amber-400/20"
                              : "bg-stone-800 text-stone-400 border-stone-700 hover:border-stone-500"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 space-y-4">
                    <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-stone-500">Complexity</h4>
                    <div className="flex flex-wrap gap-2">
                      {["All", "Simple", "Intermediate", "Advanced"].map((comp) => (
                        <button
                          key={comp}
                          onClick={() => setFilterComplexity(comp as any)}
                          className={`px-5 py-2.5 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all border ${
                            filterComplexity === comp
                              ? "bg-white text-stone-900 border-white shadow-lg shadow-white/10"
                              : "bg-stone-800 text-stone-400 border-stone-700 hover:border-stone-500"
                          }`}
                        >
                          {comp}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-stone-800">
                  <p className="text-[9px] text-stone-500 uppercase tracking-widest leading-none">
                    Showing {filteredSentences.length} results
                  </p>
                  <button 
                    onClick={() => {
                      setFilterCategory("All");
                      setFilterComplexity("All");
                    }} 
                    className="text-[9px] text-stone-400 hover:text-white uppercase font-bold tracking-widest transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>



        {activeView === "exercise" ? (
          <ExerciseMode sentences={sentences} onClose={() => setActiveView("home")} />
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <AnimatePresence mode="popLayout">
            {filteredSentences.length > 0 ? (
              filteredSentences.map((sentence: Sentence, index: number) => {
                const isFilterActive = searchQuery || filterCategory !== "All" || filterComplexity !== "All";
                const isHome = activeView === 'home' && !isFilterActive;
                const isFeatured = index === 0 && isHome;
                const showDivider = index === 15 && isHome;
                
                return (
                  <motion.div 
                    key={sentence.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className={isFeatured || showDivider || (index === 22 && isHome) || (index === 29 && isHome) || (index === 36 && isHome) || (index === 43 && isHome) || (index === 49 && isHome) || (index === 56 && isHome) || (index === 63 && isHome) || (index === 69 && isHome) || (index === 77 && isHome) || (index === 87 && isHome) || (index === 98 && isHome) || (index === 107 && isHome) || (index === 117 && isHome) || (index === 126 && isHome) || (index === 136 && isHome) || (index === 143 && isHome) || (index === 152 && isHome) ? 'md:col-span-2' : ''}
                  >
                    {showDivider && (
                      <div className="col-span-full my-12 relative">
                        <div className="flex items-center gap-4">
                          <div className="flex-1 h-[1px] bg-stone-200" />
                          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-stone-300 bg-glass-base px-4">
                            Deep Insights
                          </span>
                          <div className="flex-1 h-[1px] bg-stone-200" />
                        </div>
                      </div>
                    )}

                    {index === 22 && isHome && (
                      <div id="section-22" className="col-span-full py-24 relative overflow-hidden rounded-3xl bg-amber-50/30 border border-amber-100/50 my-8">
                        <div className="flex flex-col items-center gap-4 relative z-10">
                          <div className="w-12 h-[1px] bg-amber-300" />
                          <span className="text-xs uppercase font-black tracking-[0.8em] text-amber-900/60 px-6">
                            Daily Rituals
                          </span>
                          <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-amber-400" />
                             <div className="w-8 h-[2px] bg-amber-400" />
                             <div className="w-2 h-2 rounded-full bg-amber-400" />
                          </div>
                        </div>
                        {/* Decorative circles for this section */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/40 rounded-full blur-2xl -mr-16 -mt-16" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-100/40 rounded-full blur-2xl -ml-16 -mb-16" />
                      </div>
                    )}

                    {index === 29 && isHome && (
                      <div id="section-29" className="col-span-full py-24 relative overflow-hidden rounded-3xl bg-stone-800 my-12 shadow-2xl">
                        <div className="flex flex-col items-center gap-4 relative z-10">
                          <div className="w-16 h-[1px] bg-stone-600" />
                          <span className="text-sm uppercase font-black tracking-[1em] text-stone-100 px-8">
                            Personal Care
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rotate-45 bg-amber-400" />
                            <div className="w-24 h-[1px] bg-stone-500" />
                            <div className="w-1.5 h-1.5 rotate-45 bg-amber-400" />
                          </div>
                        </div>
                        {/* Dramatic section transitions */}
                        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-700 to-transparent" />
                      </div>
                    )}

                    {index === 36 && isHome && (
                      <div id="section-36" className="col-span-full py-32 relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-indigo-50/50 to-rose-50/50 border border-indigo-100/50 my-16 group">
                        <div className="flex flex-col items-center gap-6 relative z-10">
                          <div className="flex gap-2">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                            ))}
                          </div>
                          <span className="text-base uppercase font-black tracking-[1.2em] text-indigo-900/80 px-10 text-center">
                            Social Fluency
                          </span>
                          <div className="w-48 h-[1px] bg-gradient-to-r from-transparent via-indigo-300 to-transparent" />
                        </div>
                        {/* Artistic elements */}
                        <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-200/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-rose-200/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                      </div>
                    )}

                    {index === 43 && isHome && (
                      <div id="section-43" className="col-span-full py-40 relative overflow-hidden rounded-[4rem] bg-stone-900 my-24 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
                        <div className="flex flex-col items-center gap-8 relative z-10">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="w-16 h-16 border border-stone-700 rounded-full flex items-center justify-center"
                          >
                            <div className="w-2 h-2 bg-amber-400 rounded-full" />
                          </motion.div>
                          <div className="text-center space-y-4">
                            <span className="text-lg uppercase font-black tracking-[1.5em] text-white block">
                              Proper Etiquette
                            </span>
                            <span className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">
                              Manners & Posture for Daily Life
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-32 h-[1px] bg-gradient-to-l from-stone-600 to-transparent" />
                            <div className="w-2 h-2 rotate-45 bg-stone-700" />
                            <div className="w-32 h-[1px] bg-gradient-to-r from-stone-600 to-transparent" />
                          </div>
                        </div>
                        {/* Dramatic lighting elements */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-amber-500/20 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-700 to-transparent" />
                      </div>
                    )}

                    {index === 49 && isHome && (
                      <div id="section-49" className="col-span-full py-48 relative overflow-hidden rounded-[5rem] bg-stone-100 border-y border-stone-200/50 my-32">
                        <div className="flex flex-col items-center gap-10 relative z-10 px-6 text-center">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 rounded-2xl bg-stone-900 flex items-center justify-center rotate-12">
                               <Sparkles className="w-6 h-6 text-amber-400" />
                             </div>
                          </div>
                          <div className="space-y-4">
                            <span className="text-2xl md:text-3xl uppercase font-black tracking-[1.8em] text-stone-900 block pl-[1.8em]">
                              Order
                            </span>
                            <span className="text-xs text-stone-500 uppercase tracking-[0.4em] font-bold block">
                              Self-Discipline & Daily Care
                            </span>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="w-2 h-2 rounded-full bg-stone-300" />
                            <div className="w-48 h-[1px] bg-stone-300" />
                            <div className="w-2 h-2 rounded-full bg-stone-300" />
                          </div>
                        </div>
                        {/* Elegant background texture */}
                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-stone-50/0 via-stone-50/50 to-stone-50/0" />
                      </div>
                    )}

                    {index === 56 && isHome && (
                      <div id="section-56" className="col-span-full py-56 relative overflow-hidden rounded-[6rem] bg-stone-900 my-40 group">
                        <div className="absolute inset-0 opacity-20">
                           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent animate-pulse" />
                        </div>
                        <div className="flex flex-col items-center gap-12 relative z-10 text-center">
                          <motion.div 
                            animate={{ 
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="w-20 h-[1px] bg-amber-400" 
                          />
                          <div className="space-y-6">
                            <span className="text-3xl md:text-5xl uppercase font-black tracking-[1.5em] text-white block pl-[1.5em] drop-shadow-2xl">
                              Fluency
                            </span>
                            <span className="text-sm text-amber-200/50 uppercase tracking-[0.8em] font-bold block">
                              Casual Conversational Mastery
                            </span>
                          </div>
                          <div className="flex gap-4">
                            {[...Array(5)].map((_, i) => (
                              <div key={i} className="w-1 h-1 bg-stone-700 rounded-full" />
                            ))}
                          </div>
                        </div>
                        
                        {/* Decorative side blurs */}
                        <div className="absolute top-1/2 -left-32 -translate-y-1/2 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px]" />
                        <div className="absolute top-1/2 -right-32 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
                      </div>
                    )}

                    {index === 63 && isHome && (
                      <div id="section-63" className="col-span-full py-40 my-20 relative overflow-hidden rounded-[2.5rem] bg-white/40 border border-stone-200/50">
                        <div className="flex flex-col items-center gap-6 relative z-10">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-[1.5px] bg-stone-300" />
                            <div className="w-2 h-2 rounded-full border-2 border-amber-500" />
                            <div className="w-10 h-[1.5px] bg-stone-300" />
                          </div>
                          <div className="text-center">
                            <h3 className="text-2xl font-serif italic text-stone-800 mb-2">Dressing & Attire</h3>
                            <p className="text-[10px] uppercase font-black tracking-[0.5em] text-stone-400">Essential Everyday Care</p>
                          </div>
                          <div className="w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-stone-200 to-transparent" />
                        </div>
                        {/* Subtle wave background */}
                        <motion.div 
                          animate={{ x: [0, 10, -10, 0] }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 opacity-[0.05] pointer-events-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 Q25 0 50 10 T100 10' fill='none' stroke='black' stroke-width='1'/%3E%3C/svg%3E")`,
                            backgroundSize: '100px 20px'
                          }}
                        />
                      </div>
                    )}
                    
                    {index === 69 && isHome && (
                      <div id="section-69" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-indigo-900/5 border-2 border-dashed border-indigo-200/50 my-32">
                         <div className="flex flex-col items-center gap-10 relative z-10 text-center px-6">
                            <div className="flex -space-x-4">
                              {[...Array(3)].map((_, i) => (
                                <motion.div 
                                  key={i}
                                  animate={{ 
                                    y: [-5, 5, -5],
                                    scale: [1, 1.1, 1]
                                  }}
                                  transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                                  className="w-16 h-16 rounded-full bg-white border border-indigo-100 shadow-sm flex items-center justify-center backdrop-blur-sm"
                                >
                                  <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                                    <div className="w-4 h-4 rounded-full border-2 border-indigo-400 opacity-30" />
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                            <div className="space-y-4">
                              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-[1em] text-indigo-900/80 pl-[1em]">Laundry</h3>
                              <p className="text-xs uppercase font-bold tracking-[0.4em] text-indigo-400">Freshness & Household Care</p>
                            </div>
                            <motion.div 
                              animate={{ width: ["0%", "100%", "0%"] }}
                              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                              className="h-[1.5px] max-w-sm bg-gradient-to-r from-transparent via-indigo-300 to-transparent" 
                            />
                         </div>
                         {/* Soft bubble background */}
                         <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
                            {[...Array(20)].map((_, i) => (
                              <motion.div 
                                key={i}
                                initial={{ y: "110%", x: `${Math.random() * 100}%` }}
                                animate={{ y: "-10%", x: `${Math.random() * 100}%` }}
                                transition={{ duration: 10 + Math.random() * 20, repeat: Infinity, ease: "linear" }}
                                className="absolute w-4 h-4 rounded-full border border-indigo-200"
                              />
                            ))}
                         </div>
                      </div>
                    )}

                    {index === 77 && isHome && (
                      <div id="section-77" className="col-span-full py-48 relative overflow-hidden rounded-[5rem] bg-[#fdfcfb] border border-[#f5f1ea] my-40">
                        <div className="flex flex-col items-center gap-12 relative z-10 px-6 text-center">
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-px bg-stone-300" />
                            <div className="w-4 h-4 rotate-45 border-2 border-amber-500/50" />
                            <div className="w-16 h-px bg-stone-300" />
                          </div>
                          <div className="space-y-6">
                            <h3 className="text-4xl md:text-6xl font-serif text-stone-800 tracking-tight">Daily Good Manners</h3>
                            <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full" />
                            <p className="text-[11px] uppercase font-black tracking-[0.6em] text-stone-400 pl-[0.6em]">Politeness & Social Grace</p>
                          </div>
                          <div className="flex gap-2">
                             {[...Array(3)].map((_, i) => (
                               <div key={i} className="w-1.5 h-1.5 rounded-full bg-stone-200" />
                             ))}
                          </div>
                        </div>
                        {/* Decorative background elements */}
                        <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-50 rounded-full blur-[100px] opacity-60" />
                        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-stone-100 rounded-full blur-[100px] opacity-60" />
                      </div>
                    )}

                    {index === 87 && isHome && (
                      <div id="section-87" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-stone-900 border border-stone-800 my-32">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ y: [0, -10, 0] }}
                              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                              className="w-14 h-14 rounded-full bg-stone-800 flex items-center justify-center border border-stone-700"
                            >
                              <Sparkles className="w-6 h-6 text-amber-400" />
                            </motion.div>
                          </div>
                          <div className="space-y-6">
                            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-[0.25em] leading-tight">
                              Home <span className="text-amber-400">Maintenance</span>
                            </h2>
                            <p className="text-[10px] text-stone-500 uppercase tracking-[0.5em] font-medium max-w-md mx-auto leading-relaxed">
                              Essential phrases for household chores, repairs, and daily upkeep.
                            </p>
                          </div>
                          <div className="w-full max-w-lg h-[1px] bg-gradient-to-r from-transparent via-stone-700 to-transparent" />
                        </div>
                        {/* Decorative background stripes */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-stone-800/20 rounded-full blur-3xl -mr-32 -mt-32" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-900/10 rounded-full blur-3xl -ml-32 -mb-32" />
                      </div>
                    )}

                    {index === 98 && isHome && (
                      <div id="section-98" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-amber-500 border border-amber-400 my-32 shadow-[0_0_100px_rgba(245,158,11,0.2)]">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ rotate: [0, 360] }}
                              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-xl"
                            >
                              <Zap className="w-8 h-8 text-stone-900" />
                            </motion.div>
                          </div>
                          <div className="space-y-8">
                            <div className="inline-block px-6 py-2 bg-stone-900 rounded-full">
                              <span className="text-[12px] font-black text-white uppercase tracking-[0.4em]">Section Header</span>
                            </div>
                            <h2 className="text-4xl md:text-7xl font-black text-stone-900 uppercase tracking-tighter leading-[0.8] mb-4">
                              Common Phrasal <br /> Verbs <span className="text-white/80">With PASS</span>
                            </h2>
                            <p className="text-[12px] text-stone-800 uppercase tracking-[0.6em] font-bold max-w-xl mx-auto leading-loose bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
                              Master the various meanings of "PASS" in daily conversation
                            </p>
                          </div>
                          <div className="w-32 h-[4px] bg-stone-900 rounded-full mt-4" />
                        </div>
                        
                        {/* Dramatic separator lines */}
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-stone-900/10 to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-stone-900/10 to-transparent" />
                      </div>
                    )}

                    {index === 107 && isHome && (
                      <div id="section-107" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-stone-900 border border-stone-800 my-32 shadow-2xl">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 4, repeat: Infinity }}
                              className="w-16 h-16 rounded-full bg-amber-500 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.4)]"
                            >
                              <MessageSquare className="w-8 h-8 text-stone-900" />
                            </motion.div>
                          </div>
                          <div className="space-y-8">
                            <div className="inline-block px-6 py-2 bg-stone-800 rounded-full border border-stone-700">
                              <span className="text-[12px] font-black text-amber-500 uppercase tracking-[0.4em]">New Collection</span>
                            </div>
                            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-4">
                              English for Daily <br /> <span className="text-amber-500">Casual Conversations</span>
                            </h2>
                            <p className="text-[12px] text-stone-400 uppercase tracking-[0.6em] font-bold max-w-xl mx-auto leading-loose p-4">
                              Common physical and social actions expressed naturally
                            </p>
                          </div>
                          <div className="w-48 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-4" />
                        </div>
                        
                        {/* Dramatic separator lines */}
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-700 to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-700 to-transparent" />
                      </div>
                    )}

                    {index === 117 && isHome && (
                      <div id="section-117" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-indigo-900 to-stone-900 border border-indigo-500/30 my-32 shadow-2xl shadow-indigo-500/20">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.1, 1],
                                opacity: [0.7, 1, 0.7]
                              }}
                              transition={{ duration: 3, repeat: Infinity }}
                              className="w-20 h-20 rounded-2xl bg-indigo-500 flex items-center justify-center shadow-[0_0_60px_rgba(99,102,241,0.5)] rotate-45"
                            >
                              <Activity className="w-10 h-10 text-white -rotate-45" />
                            </motion.div>
                          </div>
                          <div className="space-y-8">
                            <div className="inline-block px-6 py-2 bg-indigo-500/20 rounded-full border border-indigo-500/30 backdrop-blur-md">
                              <span className="text-[12px] font-black text-indigo-300 uppercase tracking-[0.4em]">Essential Concepts</span>
                            </div>
                            <h2 className="text-4xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-4">
                              Everyday <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">Body Sensations</span>
                            </h2>
                            <div className="flex items-center justify-center gap-4">
                                <div className="h-[1px] w-12 bg-indigo-500/50" />
                                <p className="text-[13px] text-indigo-200/60 uppercase tracking-[0.4em] font-medium max-w-xl mx-auto leading-loose px-4">
                                    Expressing physical feelings naturally
                                </p>
                                <div className="h-[1px] w-12 bg-indigo-500/50" />
                            </div>
                          </div>
                          
                          {/* Long focused line to separate */}
                          <div className="w-full max-w-4xl h-[4px] mt-12 relative">
                            <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-sm" />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-400 to-transparent rounded-full shadow-[0_0_20px_rgba(129,140,248,0.8)]" />
                          </div>
                        </div>
                        
                        {/* Decorative elements */}
                        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
                        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />
                      </div>
                    )}

                    {index === 126 && isHome && (
                      <div id="section-126" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-rose-900 via-stone-900 to-stone-900 border border-rose-500/30 my-32 shadow-2xl shadow-rose-500/20">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.15, 1],
                                rotate: [0, 5, -5, 0]
                              }}
                              transition={{ duration: 4, repeat: Infinity }}
                              className="w-20 h-20 rounded-3xl bg-rose-600 flex items-center justify-center shadow-[0_0_60px_rgba(225,29,72,0.5)] shadow-rose-600/50"
                            >
                              <Target className="w-10 h-10 text-white" />
                            </motion.div>
                          </div>
                          <div className="space-y-8">
                            <div className="inline-block px-6 py-2 bg-rose-500/20 rounded-full border border-rose-500/30 backdrop-blur-md">
                              <span className="text-[12px] font-black text-rose-300 uppercase tracking-[0.4em]">Advanced Fluency</span>
                            </div>
                            <h2 className="text-4xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-4">
                              Social <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-400 via-orange-400 to-rose-400">Reactions</span>
                            </h2>
                            <div className="flex items-center justify-center gap-4">
                                <div className="h-[1px] w-12 bg-rose-500/50" />
                                <p className="text-[13px] text-rose-200/60 uppercase tracking-[0.4em] font-medium max-w-xl mx-auto leading-loose px-4">
                                    Expressing annoyance and suspicion with precision
                                </p>
                                <div className="h-[1px] w-12 bg-rose-500/50" />
                            </div>
                          </div>
                          
                          {/* Long focused line to separate - HIGH INTENSITY */}
                          <div className="w-full max-w-5xl h-[8px] mt-16 relative">
                             <div className="absolute inset-0 bg-rose-500/40 rounded-full blur-md" />
                             <motion.div 
                               animate={{ 
                                 opacity: [0.5, 1, 0.5],
                                 scaleY: [1, 1.2, 1]
                               }}
                               transition={{ duration: 2, repeat: Infinity }}
                               className="absolute inset-0 bg-gradient-to-r from-transparent via-rose-400 to-transparent rounded-full shadow-[0_0_40px_rgba(244,63,94,1)]" 
                             />
                             <div className="absolute inset-0 bg-white/20 blur-[1px] rounded-full scale-y-50" />
                          </div>
                        </div>
                        
                        {/* Decorative elements */}
                        <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-rose-600/10 rounded-full blur-[150px]" />
                        <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] bg-orange-600/10 rounded-full blur-[150px]" />
                      </div>
                    )}

                    {index === 136 && isHome && (
                      <div id="section-136" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-amber-900 via-stone-900 to-stone-900 border border-amber-500/30 my-32 shadow-2xl shadow-amber-500/20">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.2, 1],
                                rotate: [0, 10, -10, 0]
                              }}
                              transition={{ duration: 5, repeat: Infinity }}
                              className="w-20 h-20 rounded-3xl bg-amber-600 flex items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.5)] shadow-amber-600/50"
                            >
                              <Zap className="w-10 h-10 text-white" />
                            </motion.div>
                          </div>
                          <div className="space-y-8">
                            <div className="inline-block px-6 py-2 bg-amber-500/20 rounded-full border border-amber-500/30 backdrop-blur-md">
                              <span className="text-[12px] font-black text-amber-300 uppercase tracking-[0.4em]">Simple English Verbs</span>
                            </div>
                            <h2 className="text-4xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-4">
                              Action <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400">Verbs</span>
                            </h2>
                            <div className="flex items-center justify-center gap-4">
                                <div className="h-[1px] w-12 bg-amber-500/50" />
                                <p className="text-[13px] text-amber-200/60 uppercase tracking-[0.4em] font-medium max-w-xl mx-auto leading-loose px-4">
                                    Common physical actions for daily life
                                </p>
                                <div className="h-[1px] w-12 bg-amber-500/50" />
                            </div>
                          </div>
                          
                          {/* Long focused line to separate - THE FOCUS LINE REQUESTED */}
                          <div className="w-full max-w-5xl h-[12px] mt-20 relative">
                             <div className="absolute inset-0 bg-amber-500/40 rounded-full blur-xl animate-pulse" />
                             <motion.div 
                               animate={{ 
                                 opacity: [0.6, 1, 0.6],
                                 scaleY: [1, 1.5, 1],
                                 boxShadow: ["0 0 20px #f59e0b", "0 0 50px #f59e0b", "0 0 20px #f59e0b"]
                               }}
                               transition={{ duration: 3, repeat: Infinity }}
                               className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" 
                             />
                             <div className="absolute inset-0 bg-white/30 blur-[1px] rounded-full scale-y-25" />
                          </div>
                        </div>
                        
                        {/* Decorative elements */}
                        <div className="absolute -top-32 -right-32 w-[35rem] h-[35rem] bg-amber-600/10 rounded-full blur-[150px]" />
                        <div className="absolute -bottom-32 -left-32 w-[35rem] h-[35rem] bg-yellow-600/10 rounded-full blur-[150px]" />
                      </div>
                    )}

                    {index === 143 && isHome && (
                      <div id="section-143" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-cyan-900 via-stone-900 to-stone-900 border border-cyan-500/30 my-32 shadow-2xl shadow-cyan-500/20">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.15, 1],
                                rotateY: [0, 180, 360]
                              }}
                              transition={{ duration: 6, repeat: Infinity }}
                              className="w-20 h-20 rounded-3xl bg-cyan-600 flex items-center justify-center shadow-[0_0_60px_rgba(6,182,212,0.5)] shadow-cyan-600/50"
                            >
                              <Repeat className="w-10 h-10 text-white" />
                            </motion.div>
                          </div>
                          <div className="space-y-8">
                            <div className="inline-block px-6 py-2 bg-cyan-500/20 rounded-full border border-cyan-500/30 backdrop-blur-md">
                              <span className="text-[12px] font-black text-cyan-300 uppercase tracking-[0.4em]">Essential Mastery</span>
                            </div>
                            <h2 className="text-4xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-4">
                              Phrasal <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400">Verbs (COME)</span>
                            </h2>
                            <div className="flex items-center justify-center gap-4">
                                <div className="h-[1px] w-12 bg-cyan-500/50" />
                                <p className="text-[13px] text-cyan-200/60 uppercase tracking-[0.4em] font-medium max-w-xl mx-auto leading-loose px-4">
                                    Natural expressions with the verb 'come'
                                </p>
                                <div className="h-[1px] w-12 bg-cyan-500/50" />
                            </div>
                          </div>
                          
                          {/* Long focused line to separate - HIGH INTENSITY FOCUS */}
                          <div className="w-full max-w-6xl h-[16px] mt-24 relative">
                             <div className="absolute inset-0 bg-cyan-500/50 rounded-full blur-2xl animate-pulse" />
                             <motion.div 
                               animate={{ 
                                 opacity: [0.7, 1, 0.7],
                                 scaleY: [1, 1.4, 1],
                                 boxShadow: ["0 0 30px #06b6d4", "0 0 70px #06b6d4", "0 0 30px #06b6d4"]
                               }}
                               transition={{ duration: 2.5, repeat: Infinity }}
                               className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full" 
                             />
                             <div className="absolute inset-0 bg-white/40 blur-[2px] rounded-full scale-y-20 shrink-0" />
                             
                             {/* Floating highlight particles on the line */}
                             <motion.div 
                               animate={{ 
                                 left: ["-10%", "110%"],
                                 opacity: [0, 1, 1, 0]
                               }}
                               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                               className="absolute top-1/2 -translate-y-1/2 w-48 h-full bg-gradient-to-r from-transparent via-white to-transparent blur-sm z-30"
                             />
                          </div>
                        </div>
                        
                        {/* Decorative elements */}
                        <div className="absolute -top-32 -left-32 w-[40rem] h-[40rem] bg-cyan-600/10 rounded-full blur-[150px]" />
                        <div className="absolute -bottom-32 -right-32 w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-[150px]" />
                      </div>
                    )}

                    {index === 152 && isHome && (
                      <div id="section-152" className="col-span-full py-48 relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950 border border-amber-500/30 my-32 shadow-2xl shadow-amber-500/20">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
                        <div className="flex flex-col items-center gap-10 relative z-10 px-8 text-center underline-offset-auto">
                          <div className="flex items-center gap-4">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.2, 1],
                                rotate: [0, 90, 180, 270, 360]
                              }}
                              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                              className="w-20 h-20 rounded-3xl bg-amber-600 flex items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.5)] shadow-amber-600/50"
                            >
                              <MessageSquare className="w-10 h-10 text-white" />
                            </motion.div>
                          </div>
                          <div className="space-y-8">
                            <div className="inline-block px-6 py-2 bg-amber-500/20 rounded-full border border-amber-500/30 backdrop-blur-md">
                              <span className="text-[12px] font-black text-amber-300 uppercase tracking-[0.4em]">Conversation Mastery</span>
                            </div>
                            <h2 className="text-4xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-4">
                              Casual <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400">Conversations</span>
                            </h2>
                            <div className="flex items-center justify-center gap-4">
                                <div className="h-[1px] w-12 bg-amber-500/50" />
                                <p className="text-[13px] text-amber-200/60 uppercase tracking-[0.4em] font-medium max-w-xl mx-auto leading-loose px-4">
                                    Natural expressions for social ease
                                </p>
                                <div className="h-[1px] w-12 bg-amber-500/50" />
                            </div>
                          </div>
                          
                          {/* Long focused line to separate - HIGH INTENSITY FOCUS */}
                          <div className="w-full max-w-6xl h-[16px] mt-24 relative">
                             <div className="absolute inset-0 bg-amber-500/50 rounded-full blur-2xl animate-pulse" />
                             <motion.div 
                               animate={{ 
                                 opacity: [0.7, 1, 0.7],
                                 scaleY: [1, 1.4, 1],
                                 boxShadow: ["0 0 30px #f59e0b", "0 0 70px #f59e0b", "0 0 30px #f59e0b"]
                               }}
                               transition={{ duration: 2.5, repeat: Infinity }}
                               className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full" 
                             />
                             <div className="absolute inset-0 bg-white/40 blur-[2px] rounded-full scale-y-20 shrink-0" />
                             
                             {/* Floating highlight particles on the line */}
                             <motion.div 
                               animate={{ 
                                 left: ["-10%", "110%"],
                                 opacity: [0, 1, 1, 0]
                               }}
                               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                               className="absolute top-1/2 -translate-y-1/2 w-48 h-full bg-gradient-to-r from-transparent via-white to-transparent blur-sm z-30"
                             />
                          </div>
                        </div>
                        
                        {/* Decorative elements */}
                        <div className="absolute -top-32 -left-32 w-[40rem] h-[40rem] bg-amber-600/10 rounded-full blur-[150px]" />
                        <div className="absolute -bottom-32 -right-32 w-[40rem] h-[40rem] bg-orange-600/10 rounded-full blur-[150px]" />
                      </div>
                    )}

                    <SentenceCard
                      sentence={sentence}
                      index={index}
                      isFeatured={isFeatured}
                      isFavorite={favorites.includes(sentence.id)}
                      onToggleFavorite={toggleFavorite}
                      onDelete={handleDeleteSentence}
                    />
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-24 text-center bg-white/20 backdrop-blur-md rounded-3xl border border-stone-200/50"
              >
                <div className="inline-block p-6 rounded-full bg-stone-100 mb-4">
                  <Library className="w-8 h-8 text-stone-300" />
                </div>
                <p className="font-serif text-xl text-stone-500 italic">
                  {searchQuery ? "No matches in your codex." : "Your collection is silent."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
        )}
      </main>

      <LiquidNavbar 
        onSearch={setSearchQuery} 
        activeView={activeView} 
        setActiveView={setActiveView}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
      />

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-stone-800 text-white rounded-full flex items-center justify-center shadow-2xl z-50 transition-shadow hover:shadow-stone-800/20"
      >
        <Plus className="w-8 h-8" />
      </motion.button>

      <AddAddSentenceModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddSentence} 
      />
    </div>
  );
}
