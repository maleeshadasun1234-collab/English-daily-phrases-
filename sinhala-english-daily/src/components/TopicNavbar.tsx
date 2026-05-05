import { motion, useScroll, useTransform } from "motion/react";
import { ChevronRight } from "lucide-react";
import { useRef } from "react";

interface Topic {
  name: string;
  index: number;
}

interface TopicNavbarProps {
  topics: Topic[];
  onTopicClick: (index: number) => void;
}

export default function TopicNavbar({ topics, onTopicClick }: TopicNavbarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  return (
    <div className="sticky top-0 z-40 w-full bg-white/60 backdrop-blur-xl border-b border-stone-200/50 py-3 mb-8 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative">
        <div 
          ref={scrollRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth"
        >
          {topics.map((topic) => (
            <motion.button
              key={topic.index}
              onClick={() => onTopicClick(topic.index)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl bg-stone-100/80 hover:bg-stone-900 hover:text-white border border-stone-200/50 text-[10px] uppercase font-black tracking-widest text-stone-600 transition-all shadow-sm flex items-center gap-2 whitespace-nowrap"
            >
              <div className="w-1 h-1 rounded-full bg-amber-400" />
              {topic.name}
            </motion.button>
          ))}
        </div>
        
        {/* Fading edges */}
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white/80 to-transparent pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white/80 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
