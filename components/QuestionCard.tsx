import React, { useMemo } from 'react';
import { ScenarioQuestion, DecisionOption } from '../types';

interface QuestionCardProps {
  question: ScenarioQuestion;
  onSelect: (option: DecisionOption) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onSelect }) => {
  // Shuffling options to prevent pattern recognition
  const shuffledOptions = useMemo(() => {
    return [...question.options].sort(() => Math.random() - 0.5);
  }, [question.id]);

  return (
    <div className="flex flex-col items-center space-y-12 animate-in fade-in duration-500">
      {/* Scenario Header */}
      <div className="w-full max-w-3xl space-y-6">
        <div className="flex items-center space-x-4">
          <span className="text-5xl font-black text-gray-100 leading-none">#{question.id}</span>
          <h2 className="text-xl md:text-2xl text-black font-extrabold uppercase tracking-tight leading-tight">{question.question}</h2>
        </div>
        
        <div className="p-8 md:p-12 bg-white border border-gray-200 rounded-3xl shadow-sm">
          <p className="text-lg md:text-2xl text-gray-900 font-medium leading-relaxed">
            "{question.scenario}"
          </p>
        </div>
      </div>

      <div className="w-full text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">Response Authorization</p>
      </div>

      {/* Decision Options */}
      <div className="grid grid-cols-1 gap-4 w-full max-w-3xl">
        {shuffledOptions.map((option, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(option)}
            className="group option-card p-8 text-left flex items-start space-x-5"
          >
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center border border-gray-200 rounded-full font-bold text-sm text-gray-400 group-hover:border-[#1A73E8] group-hover:text-[#1A73E8] transition-colors">
              {String.fromCharCode(65 + idx)}
            </div>
            <div className="flex-1">
              <p className="text-base md:text-xl font-bold leading-snug text-gray-800">
                {option.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;