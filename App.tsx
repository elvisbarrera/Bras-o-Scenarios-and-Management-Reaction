import React, { useState } from 'react';
import { QUESTIONS } from './constants';
import { DecisionOption, AnswerType } from './types';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import ResultView from './components/ResultView';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'START' | 'QUIZ' | 'RESULT'>('START');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ questionId: number, type: AnswerType }[]>([]);

  const handleStart = () => {
    setTotalScore(0);
    setUserAnswers([]);
    setCurrentIndex(0);
    setGameState('QUIZ');
  };

  const handleSelect = (option: DecisionOption) => {
    setTotalScore(prev => prev + option.points);
    setUserAnswers(prev => [...prev, { questionId: QUESTIONS[currentIndex].id, type: option.type }]);

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setGameState('RESULT');
    }
  };

  const handleRestart = () => {
    setGameState('START');
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#FFFFFF] text-[#000000]">
      {/* Google Material Header */}
      <header className="w-full max-w-5xl pt-12 pb-8 px-6 text-center md:text-left md:flex md:items-end md:justify-between border-b border-gray-100">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none text-black">
            Brasão Executive
          </h1>
          <p className="text-[11px] uppercase tracking-[0.6em] text-gray-400 font-bold">Floor Audit & Certification</p>
        </div>
        <div className="hidden md:block">
          <p className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Operational Standard 5.1</p>
        </div>
      </header>

      {/* Main Simulation Area */}
      <main className="w-full flex-1 flex flex-col items-center justify-center max-w-7xl mx-auto py-12">
        {gameState === 'START' && (
          <div className="max-w-3xl w-full px-6 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
             <div className="p-12 md:p-20 bg-white border border-gray-200 rounded-3xl shadow-sm text-center">
                <h2 className="text-xl font-bold uppercase tracking-[0.3em] mb-10 text-gray-500">Floor Briefing</h2>
                <p className="text-black font-bold text-2xl md:text-4xl mb-14 leading-tight">
                  "Protect the brand, maximize revenue, and never let a policy stop an Excellence moment."
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                  <button
                    onClick={handleStart}
                    className="btn-material flex-1 py-6 text-sm uppercase tracking-[0.2em]"
                  >
                    Initiate Floor Audit
                  </button>
                </div>
             </div>
             <div className="text-center space-y-2">
               <p className="text-[11px] uppercase tracking-[0.4em] font-bold text-gray-400">Authorized Personnel Only &bull; Strategy Division</p>
             </div>
          </div>
        )}

        {gameState === 'QUIZ' && (
          <div className="w-full max-w-4xl px-6">
            <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />
            <div className="mt-16 w-full">
                <QuestionCard 
                  key={currentIndex}
                  question={QUESTIONS[currentIndex]} 
                  onSelect={handleSelect} 
                />
            </div>
          </div>
        )}

        {gameState === 'RESULT' && (
          <ResultView 
            totalScore={totalScore}
            userAnswers={userAnswers}
            onRestart={handleRestart} 
          />
        )}
      </main>

      {/* Material Footer */}
      <footer className="w-full max-w-5xl py-8 px-6 border-t border-gray-50 text-center flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-gray-400">&copy; MMXXIV Brasão Executive Audit</p>
        <div className="flex space-x-4">
            <span className="text-[9px] uppercase tracking-widest text-blue-600 font-bold">Excellence Hub</span>
            <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Confidential</span>
        </div>
      </footer>
    </div>
  );
};

export default App;