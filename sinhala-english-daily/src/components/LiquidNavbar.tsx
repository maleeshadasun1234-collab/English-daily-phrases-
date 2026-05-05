import { motion } from "motion/react";
import { Search, User, Heart, Home, Brain, Filter } from "lucide-react";

interface NavbarProps {
  onSearch: (query: string) => void;
  activeView: "home" | "profile" | "exercise";
  setActiveView: (view: "home" | "profile" | "exercise") => void;
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
}

export default function LiquidNavbar({ onSearch, activeView, setActiveView, showFilters, setShowFilters }: NavbarProps) {
  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg">
      <div className="bg-white/40 backdrop-blur-3xl rounded-3xl p-4 flex items-center gap-4 liquid-shadow border border-white/20">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search words or phrases..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-white/40 border border-stone-200/50 rounded-2xl py-3 pl-12 pr-12 text-xs focus:ring-2 focus:ring-stone-400/20 outline-none transition-all placeholder:text-stone-400"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg transition-all ${showFilters ? "bg-stone-800 text-white" : "text-stone-400 hover:bg-stone-100"}`}
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setActiveView("home")}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all relative overflow-hidden ${activeView === "home" ? "bg-stone-800 text-white shadow-xl shadow-stone-800/20" : "bg-white/40 hover:bg-white/60 text-stone-400 border border-stone-200/50"}`}
          >
            <Home className="w-5 h-5 relative z-10" />
            {activeView === "home" && (
              <motion.div 
                layoutId="active-bg"
                className="absolute inset-0 bg-stone-800"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
              />
            )}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setActiveView("profile")}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all relative overflow-hidden ${activeView === "profile" ? "bg-stone-800 text-white shadow-xl shadow-stone-800/20" : "bg-white/40 hover:bg-white/60 text-stone-400 border border-stone-200/50"}`}
          >
            <User className="w-5 h-5 relative z-10" />
            {activeView === "profile" && (
              <motion.div 
                layoutId="active-bg"
                className="absolute inset-0 bg-stone-800"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
              />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setActiveView("exercise")}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all relative overflow-hidden ${activeView === "exercise" ? "bg-stone-800 text-white shadow-xl shadow-stone-800/20" : "bg-white/40 hover:bg-white/60 text-stone-400 border border-stone-200/50"}`}
          >
            <Brain className="w-5 h-5 relative z-10" />
            {activeView === "exercise" && (
              <motion.div 
                layoutId="active-bg"
                className="absolute inset-0 bg-stone-800"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
              />
            )}
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
