import { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Copy, Check, Trash2, Volume2 } from "lucide-react";
import { Sentence } from "../data";

interface SentenceCardProps {
  sentence: Sentence;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onDelete?: (id: string) => void;
  index: number;
  key?: string | number;
  isFeatured?: boolean;
}

export default function SentenceCard({ sentence, isFavorite, onToggleFavorite, onDelete, index, isFeatured }: SentenceCardProps) {
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = (e: MouseEvent) => {
    e.stopPropagation();
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(sentence.english);
    
    // Attempt to find a high-quality English voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang === "en-US" && v.name.includes("Google")) || 
                           voices.find(v => v.lang.startsWith("en-") && v.name.includes("Female")) ||
                           voices.find(v => v.lang.startsWith("en-"));
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.lang = "en-US";
    utterance.rate = 0.85; // Slightly slower for better educational focus
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(sentence.english);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /**
   * Highlights the main phrase within the example sentence
   */
  const renderHighlightedExample = (example: string, phrase: string) => {
    // 1. Strip trailing punctuation from search phrase first
    const searchPhrase = phrase.replace(/[.!?,]$/, '');
    // 2. Then escape the result for regex
    const escapedPhrase = searchPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    if (!escapedPhrase) return <p className="font-serif text-stone-600 italic leading-relaxed">"{example}"</p>;

    const regex = new RegExp(`(${escapedPhrase})`, 'gi');
    const parts = example.split(regex);
    
    return (
      <p className="font-serif text-stone-600 italic leading-relaxed">
        "
        {parts.map((part, i) => 
          part.toLowerCase() === searchPhrase.toLowerCase() ? (
            <span key={i} className="bg-yellow-200 px-1 rounded-sm not-italic font-bold text-stone-900 mx-0.5">
              {part}
            </span>
          ) : (
            part
          )
        )}
        "
      </p>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.985 }}
      className="relative h-full cursor-default"
    >
      <div className={`frosted-glass rounded-3xl p-8 liquid-shadow group/card hover:bg-white/70 transition-all duration-700 h-full flex flex-col justify-between ${isFeatured ? 'bg-white/60' : 'bg-white/30'}`}>
        {/* Subtle decorative ripple highlight on hover */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-1000 pointer-events-none" />
        
        <div className="space-y-6 relative z-10">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full border border-stone-300/50 flex items-center justify-center text-[11px] font-bold text-stone-400 bg-white/20">
                {index + 1}
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold">
                {isFeatured ? "Phrase of the day" : sentence.category}
              </span>
              <span className={`text-[8px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-full border ${
                sentence.complexity === "Simple" ? "border-green-200 text-green-500" :
                sentence.complexity === "Intermediate" ? "border-amber-200 text-amber-500" :
                "border-rose-200 text-rose-500"
              }`}>
                {sentence.complexity}
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={() => onToggleFavorite(sentence.id)}
              className={`w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center transition-all ${isFavorite ? "bg-stone-800 text-white border-stone-800 shadow-lg shadow-stone-800/10" : "text-stone-400 bg-white/50 hover:border-stone-800 hover:text-stone-800"}`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
            </motion.button>
          </div>

          <div>
            <div className="flex justify-between items-start gap-4 mb-6">
              <div className="flex-1 group/text">
                <h3 className={`font-serif leading-tight text-stone-800 transition-all duration-500 group-hover/card:translate-x-1 ${isFeatured ? 'text-4xl md:text-5xl italic' : 'text-2xl md:text-3xl'}`}>
                  "{sentence.english}"
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1, color: "#2563eb" }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSpeak}
                  className={`mt-3 flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 text-[11px] font-bold uppercase tracking-wider ${isPlaying ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-stone-100 text-stone-400 hover:bg-blue-50 hover:text-blue-600 border border-stone-200/50'}`}
                >
                  <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? 'animate-pulse' : ''}`} />
                  {isPlaying ? "Playing..." : "Listen"}
                </motion.button>
              </div>
              <motion.button
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleCopy}
                className="mt-2 text-stone-300 hover:text-stone-800 transition-colors p-1"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </motion.button>
            </div>
            <div className="h-[1px] w-full bg-stone-200 mb-6 group-hover/card:w-4/5 transition-all duration-700" />
            <p className={`font-serif text-stone-700 sinhala-font transition-all duration-500 group-hover/card:translate-x-2 ${isFeatured ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl font-light'}`}>
              {sentence.sinhala}
            </p>

            {sentence.keyword && (
              <div className="mt-8 flex justify-start">
                <div className="bg-blue-600/10 border border-blue-500/20 px-4 py-2 rounded-2xl flex items-center gap-3">
                  <span className="text-blue-600 font-bold uppercase tracking-wider text-[11px]">
                    {sentence.keyword.word}
                  </span>
                  <div className="w-[1px] h-3 bg-blue-500/30" />
                  <span className="text-blue-800/80 text-sm font-medium sinhala-font">
                    {sentence.keyword.meaning}
                  </span>
                </div>
              </div>
            )}
            
            {sentence.example && (
              <div className="mt-8 p-4 rounded-2xl bg-yellow-400/10 border border-yellow-200 group-hover/card:bg-yellow-400/20 transition-all duration-500">
                <p className="text-[10px] uppercase tracking-widest text-yellow-700 font-black mb-2 opacity-70">Example Usage</p>
                {renderHighlightedExample(sentence.example, sentence.english)}
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-stone-300 uppercase tracking-widest">Codex No. {sentence.id.padStart(3, '0')}</span>
            {sentence.isUserAdded && onDelete && (
              <motion.button 
                whileHover={{ scale: 1.2, color: "#ef4444" }}
                whileTap={{ scale: 0.8 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(sentence.id);
                }}
                className="text-stone-300 hover:text-red-500 transition-colors p-2 -m-2"
                title="Delete sentence"
              >
                <Trash2 className="w-4 h-4" />
              </motion.button>
            )}
          </div>
          {isFeatured && (
             <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1, 2, 3].map(i => (
                    <motion.div
                      key={i}
                      animate={isPlaying ? { height: [4, 12, 4] } : { height: 4 }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                      className="w-0.5 bg-stone-800 rounded-full"
                    />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-stone-800 uppercase tracking-widest">
                  Audio Active
                </span>
             </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
