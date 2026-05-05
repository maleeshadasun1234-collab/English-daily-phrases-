import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send } from "lucide-react";
import { Sentence } from "../data";

interface AddSentenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (sentence: Omit<Sentence, "id">) => boolean;
}

export default function AddAddSentenceModal({ isOpen, onClose, onAdd }: AddSentenceModalProps) {
  const [english, setEnglish] = useState("");
  const [sinhala, setSinhala] = useState("");
  const [keyword, setKeyword] = useState("");
  const [keywordMeaning, setKeywordMeaning] = useState("");
  const [example, setExample] = useState("");
  const [category, setCategory] = useState<Sentence["category"]>("Casual");
  const [complexity, setComplexity] = useState<Sentence["complexity"]>("Simple");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!english || !sinhala) return;
    
    const success = onAdd({
      english,
      sinhala,
      example: example || undefined,
      category,
      complexity,
      keyword: keyword && keywordMeaning ? { word: keyword, meaning: keywordMeaning } : undefined,
    });
    
    if (success) {
      // Reset and close
      setEnglish("");
      setSinhala("");
      setKeyword("");
      setKeywordMeaning("");
      setExample("");
      setCategory("Casual");
      setComplexity("Simple");
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[60]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-[90%] max-w-lg"
          >
            <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] p-8 shadow-2xl border border-white/50">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif text-stone-800 italic">Add to your Codex</h2>
                <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-stone-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">English Phrase</label>
                  <input
                    required
                    value={english}
                    onChange={(e) => setEnglish(e.target.value)}
                    placeholder="e.g., Piece of cake"
                    className="w-full bg-white/50 border border-stone-200 rounded-2xl py-3 px-5 text-sm focus:ring-2 focus:ring-stone-400/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">Sinhala Meaning</label>
                  <input
                    required
                    value={sinhala}
                    onChange={(e) => setSinhala(e.target.value)}
                    placeholder="e.g., ඉතා පහසු වැඩක්"
                    className="w-full bg-white/50 border border-stone-200 rounded-2xl py-3 px-5 text-sm focus:ring-2 focus:ring-stone-400/20 outline-none transition-all sinhala-font"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">Key Word</label>
                    <input
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="e.g., Piece"
                      className="w-full bg-white/50 border border-stone-200 rounded-2xl py-3 px-5 text-sm focus:ring-2 focus:ring-stone-400/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">Key Meaning</label>
                    <input
                      value={keywordMeaning}
                      onChange={(e) => setKeywordMeaning(e.target.value)}
                      placeholder="e.g., කෑල්ල"
                      className="w-full bg-white/50 border border-stone-200 rounded-2xl py-3 px-5 text-sm focus:ring-2 focus:ring-stone-400/20 outline-none transition-all sinhala-font"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">Example Usage (Optional)</label>
                  <textarea
                    value={example}
                    onChange={(e) => setExample(e.target.value)}
                    placeholder="How do you use this in a sentence?"
                    rows={2}
                    className="w-full bg-white/50 border border-stone-200 rounded-2xl py-3 px-5 text-sm focus:ring-2 focus:ring-stone-400/20 outline-none transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {["Casual", "Formal", "Idiom", "Daily"].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat as any)}
                        className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all border ${
                          category === cat 
                            ? "bg-stone-800 text-white border-stone-800" 
                            : "bg-white/50 text-stone-400 border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">Complexity</label>
                  <div className="flex flex-wrap gap-2">
                    {["Simple", "Intermediate", "Advanced"].map((comp) => (
                      <button
                        key={comp}
                        type="button"
                        onClick={() => setComplexity(comp as any)}
                        className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all border ${
                          complexity === comp 
                            ? "bg-stone-800 text-white border-stone-800" 
                            : "bg-white/50 text-stone-400 border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        {comp}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-stone-800 text-white rounded-2xl py-4 font-bold text-sm tracking-widest uppercase hover:bg-stone-700 transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <Send className="w-4 h-4" />
                  Add to Notebook
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
