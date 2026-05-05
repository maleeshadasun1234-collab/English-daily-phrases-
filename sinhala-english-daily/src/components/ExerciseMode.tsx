import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sentence } from "../data";
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Brain, Trophy, Volume2 } from "lucide-react";

interface ExerciseModeProps {
  sentences: Sentence[];
  onClose: () => void;
}

type ExerciseType = 'mcq-en-si' | 'mcq-si-en' | 'fill-blank' | 'reorder';

interface QuizItem {
  question: Sentence;
  options: any[];
  type: ExerciseType;
  missingWord?: string;
  scrambledWords?: string[];
  correctOrder?: string[];
}

export default function ExerciseMode({ sentences, onClose }: ExerciseModeProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [quizMode, setQuizMode] = useState<'daily' | 'random'>('daily');
  
  // For reorder mode
  const [userOrderedWords, setUserOrderedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  // Stable seed based on current date (YYYY-MM-DD)
  const todaySeed = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }, []);

  // Prepare quiz items
  const quizItems = useMemo(() => {
    let source = [...sentences];
    
    // Sort logic
    if (quizMode === 'daily') {
      const seedNum = todaySeed.split('-').reduce((acc, val) => acc + parseInt(val), 0);
      source = source.sort((a, b) => {
        const hashA = a.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + seedNum;
        const hashB = b.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + seedNum;
        return (hashA % 17) - (hashB % 17);
      });
    } else {
      source = source.sort(() => Math.random() - 0.5);
    }

    return source.slice(0, 10).map((sentence, idx) => {
      // Rotate through types: MCQ EN->SI (0), MCQ SI->EN (1), Fill-Blank (2), Reorder (3)
      // Use index or random to decide type
      const typeIndex = (quizMode === 'daily' ? idx : Math.floor(Math.random() * 4)) % 4;
      const modes: ExerciseType[] = ['mcq-en-si', 'mcq-si-en', 'fill-blank', 'reorder'];
      const type = modes[typeIndex];

      let options: any[] = [];
      let missingWord = "";
      let scrambledWords: string[] = [];
      let correctOrder: string[] = [];

      if (type === 'mcq-en-si' || type === 'mcq-si-en') {
        const distractors = sentences
          .filter(s => s.id !== sentence.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);
        options = [...distractors, sentence].sort(() => Math.random() - 0.5);
      } else if (type === 'fill-blank') {
        const words = sentence.english.split(' ');
        // Pick a word (not too short) if possible
        const candidates = words.map((w, i) => ({w, i})).filter(item => item.w.length > 3);
        const targetIndex = candidates.length > 0 
          ? candidates[Math.floor(Math.random() * candidates.length)].i 
          : Math.floor(Math.random() * words.length);
        
        missingWord = words[targetIndex].replace(/[.,?!]/g, "");
        
        // Distractors for fill-blank
        const otherSentencesWords = sentences
          .filter(s => s.id !== sentence.id)
          .map(s => s.english.split(' '))
          .flat()
          .filter(w => w.length > 3 && w.toLowerCase() !== missingWord.toLowerCase())
          .sort(() => Math.random() - 0.5);
        
        const distractors = Array.from(new Set(otherSentencesWords)).slice(0, 3);
        options = [...distractors, missingWord].sort(() => Math.random() - 0.5);
      } else if (type === 'reorder') {
        correctOrder = sentence.english.split(' ');
        scrambledWords = [...correctOrder].sort(() => Math.random() - 0.5);
      }
      
      return {
        question: sentence,
        options,
        type,
        missingWord,
        scrambledWords,
        correctOrder
      } as QuizItem;
    });
  }, [sentences, quizMode, todaySeed]);

  const currentStepItem = quizItems[currentStep];
  
  // Set up state for reorder mode when question changes
  useEffect(() => {
    if (currentStepItem.type === 'reorder') {
      setAvailableWords(currentStepItem.scrambledWords || []);
      setUserOrderedWords([]);
    }
  }, [currentStep, currentStepItem]);

  const handleAnswer = (answerId: string) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerId);
    let correct = false;
    
    if (currentStepItem.type === 'mcq-en-si' || currentStepItem.type === 'mcq-si-en') {
      correct = answerId === currentStepItem.question.id;
    } else if (currentStepItem.type === 'fill-blank') {
      correct = answerId === currentStepItem.missingWord;
    }
    
    setIsCorrect(correct);
    if (correct) {
      setScore(s => s + 1);
      // Automatically play sound on correct answer if it's English
      if (currentStepItem.type === 'mcq-si-en' || currentStepItem.type === 'reorder') {
        handleSpeak(currentStepItem.question.english);
      }
    }
  };

  const handleSpeak = (text: string) => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang === "en-US" && v.name.includes("Google")) || 
                           voices.find(v => v.lang.startsWith("en-") && v.name.includes("Female")) ||
                           voices.find(v => v.lang.startsWith("en-"));
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleREorderWordClick = (word: string, index: number, isFromAvailable: boolean) => {
    if (selectedAnswer !== null) return;

    if (isFromAvailable) {
      const newAvailable = [...availableWords];
      newAvailable.splice(index, 1);
      setAvailableWords(newAvailable);
      setUserOrderedWords([...userOrderedWords, word]);
    } else {
      const newUserOrder = [...userOrderedWords];
      newUserOrder.splice(index, 1);
      setUserOrderedWords(newUserOrder);
      setAvailableWords([...availableWords, word]);
    }
  };

  const checkReorderAnswer = () => {
    if (selectedAnswer !== null) return;
    
    const isOrderCorrect = userOrderedWords.join(' ') === currentStepItem.correctOrder?.join(' ');
    setSelectedAnswer(isOrderCorrect ? 'correct' : 'wrong');
    setIsCorrect(isOrderCorrect);
    if (isOrderCorrect) {
      setScore(s => s + 1);
      handleSpeak(currentStepItem.question.english);
    }
  };

  const nextQuestion = () => {
    if (currentStep < quizItems.length - 1) {
      setCurrentStep(s => s + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setUserOrderedWords([]);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setIsFinished(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const renderQuestionTitle = () => {
    switch(currentStepItem.type) {
      case 'mcq-en-si': return `Translate to Sinhala:`;
      case 'mcq-si-en': return `Translate to English:`;
      case 'fill-blank': return `Complete the sentence:`;
      case 'reorder': return `Order the words correctly:`;
    }
  };

  const renderQuestionText = () => {
    const q = currentStepItem.question;
    switch(currentStepItem.type) {
      case 'mcq-en-si': return (
        <div className="flex items-center justify-between gap-4">
          <span>"{q.english}"</span>
          <button 
            onClick={(e) => { e.stopPropagation(); handleSpeak(q.english); }}
            className={`p-2 rounded-full transition-all ${isPlaying ? 'bg-amber-500 text-white shadow-lg' : 'bg-stone-100 text-stone-400 hover:text-amber-600'}`}
          >
            <Volume2 className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
          </button>
        </div>
      );
      case 'mcq-si-en': return q.sinhala;
      case 'fill-blank': 
        return (
          <div className="flex items-center justify-between gap-4">
            <span>"{q.english.replace(new RegExp(`\\b${currentStepItem.missingWord}\\b`, 'i'), '_____')}"</span>
            <button 
              onClick={(e) => { e.stopPropagation(); handleSpeak(q.english); }}
              className={`p-2 rounded-full transition-all ${isPlaying ? 'bg-amber-500 text-white shadow-lg' : 'bg-stone-100 text-stone-400 hover:text-amber-600'}`}
            >
              <Volume2 className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
            </button>
          </div>
        );
      case 'reorder': return q.sinhala;
    }
  };

  const renderOptions = () => {
    if (currentStepItem.type === 'mcq-en-si' || currentStepItem.type === 'mcq-si-en' || currentStepItem.type === 'fill-blank') {
      return (
        <div className="grid grid-cols-1 gap-3">
          {currentStepItem.options.map((option, idx) => {
            const isMCQ = currentStepItem.type.startsWith('mcq');
            const optionId = isMCQ ? option.id : option;
            const optionText = isMCQ 
              ? (currentStepItem.type === 'mcq-si-en' ? option.english : option.sinhala)
              : option;
            
            const isSelected = selectedAnswer === optionId;
            const isCorrectOption = isMCQ 
              ? optionId === currentStepItem.question.id 
              : optionId === currentStepItem.missingWord;
            
            let bgColor = "bg-white hover:bg-stone-50 border-stone-100 text-stone-800";
            if (selectedAnswer) {
              if (isCorrectOption) bgColor = "bg-green-50 border-green-200 text-green-900 shadow-sm";
              else if (isSelected) bgColor = "bg-red-50 border-red-200 text-red-900 shadow-sm";
              else bgColor = "bg-white opacity-50 border-stone-100 text-stone-400";
            }

            return (
              <button
                key={idx}
                disabled={selectedAnswer !== null}
                onClick={() => handleAnswer(optionId)}
                className={`w-full p-6 text-left rounded-2xl border-2 transition-all flex items-center justify-between group ${bgColor}`}
              >
                <span className={`font-medium text-lg ${isMCQ && currentStepItem.type === 'mcq-en-si' ? 'sinhala-font' : ''}`}>
                  {optionText}
                </span>
                {selectedAnswer && isCorrectOption && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                {selectedAnswer && isSelected && !isCorrectOption && <XCircle className="w-6 h-6 text-red-500" />}
              </button>
            );
          })}
        </div>
      );
    }

    if (currentStepItem.type === 'reorder') {
      return (
        <div className="space-y-8">
          {/* Answer Area */}
          <div className={`min-h-[120px] p-6 bg-stone-50 rounded-[2rem] border-2 border-dashed flex flex-wrap gap-2 items-center justify-center transition-colors ${selectedAnswer ? (isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200') : 'border-stone-200'}`}>
            {userOrderedWords.length === 0 && !selectedAnswer && (
              <span className="text-stone-300 font-bold uppercase tracking-widest text-[10px]">Tap words to build sentence</span>
            )}
            {userOrderedWords.map((word, idx) => (
              <motion.button
                layoutId={`word-${word}`}
                key={`${word}-${idx}`}
                disabled={selectedAnswer !== null}
                onClick={() => handleREorderWordClick(word, idx, false)}
                className={`px-4 py-2 bg-white rounded-xl shadow-sm border border-stone-200 font-medium text-stone-800 hover:bg-stone-50 transition-colors ${selectedAnswer ? 'cursor-default' : 'cursor-pointer'}`}
              >
                {word}
              </motion.button>
            ))}
          </div>

          {/* Available Words */}
          <div className="flex flex-wrap gap-2 justify-center">
            <AnimatePresence>
              {availableWords.map((word, idx) => (
                <motion.button
                  layoutId={`word-${word}`}
                  key={`${word}-${idx}`}
                  disabled={selectedAnswer !== null}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => handleREorderWordClick(word, idx, true)}
                  className={`px-4 py-2 bg-stone-100 rounded-xl border border-stone-200/50 font-medium text-stone-600 hover:bg-stone-200 transition-colors ${selectedAnswer ? 'opacity-0 pointer-events-none' : ''}`}
                >
                  {word}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {userOrderedWords.length > 0 && !selectedAnswer && (
            <div className="flex justify-center pt-4">
              <button
                onClick={checkReorderAnswer}
                className="px-10 py-4 bg-amber-500 text-stone-900 font-black uppercase tracking-widest text-xs rounded-full shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Check Order
              </button>
            </div>
          )}

          {selectedAnswer && !isCorrect && (
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-center">
               <p className="text-[10px] uppercase font-black text-amber-800 tracking-widest mb-1">Correct Order:</p>
               <p className="text-stone-800 font-serif italic text-lg">"{currentStepItem.correctOrder?.join(' ')}"</p>
            </div>
          )}
        </div>
      );
    }
  };

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-6 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-12 shadow-2xl border border-stone-100 flex flex-col items-center gap-6"
        >
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center">
            <Trophy className="w-10 h-10 text-amber-600" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-stone-900 mb-2">Quiz Complete!</h2>
            <p className="text-stone-500">You scored {score} out of {quizItems.length}</p>
          </div>
          
          <div className="flex gap-4 mt-4">
            <button
              onClick={restartQuiz}
              className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Try Again
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-6 py-3 bg-stone-100 text-stone-900 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-stone-200 transition-colors"
            >
              Back to Phrases
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div className="flex items-center gap-3">
          <Brain className="w-6 h-6 text-amber-600" />
          <div>
            <h2 className="text-lg uppercase font-black tracking-widest text-stone-900">
              {quizMode === 'daily' ? 'Daily Challenge' : 'Practice Mode'}
            </h2>
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">
              {quizMode === 'daily' ? `Updated: ${todaySeed}` : 'Random Selection'}
            </p>
          </div>
        </div>
        
        <div className="flex bg-stone-100 p-1.5 rounded-2xl">
          <button
            onClick={() => { setQuizMode('daily'); restartQuiz(); }}
            className={`px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all ${quizMode === 'daily' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500'}`}
          >
            Daily
          </button>
          <button
            onClick={() => { setQuizMode('random'); restartQuiz(); }}
            className={`px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all ${quizMode === 'random' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500'}`}
          >
            Random
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="text-[10px] uppercase font-black tracking-widest text-stone-900 bg-amber-100 px-3 py-1 rounded-full">
          Level {currentStep + 1}
        </div>
        <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-stone-400">
          Question {currentStep + 1} of {quizItems.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-stone-200 rounded-full mb-12 overflow-hidden">
        <motion.div 
          className="h-full bg-amber-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep) / quizItems.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          className="space-y-8"
        >
          <div className="bg-white rounded-3xl p-10 shadow-xl border border-stone-100">
            <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-4">{renderQuestionTitle()}</p>
            <div className={`font-serif italic text-stone-900 leading-tight ${currentStepItem.type === 'mcq-en-si' ? 'text-3xl' : 'text-2xl'} ${currentStepItem.type === 'mcq-en-si' || currentStepItem.type === 'reorder' ? 'sinhala-font' : ''}`}>
              {renderQuestionText()}
            </div>
          </div>

          {renderOptions()}

          {selectedAnswer && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex justify-end"
            >
              <button
                onClick={nextQuestion}
                className="flex items-center gap-2 px-8 py-4 bg-stone-900 text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-stone-800 transition-all shadow-lg hover:translate-x-1"
              >
                {currentStep < quizItems.length - 1 ? 'Next Question' : 'View Results'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
