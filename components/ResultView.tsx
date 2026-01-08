import React from 'react';
import { TEN_STEPS_TO_EXCELLENCE, QUESTIONS } from '../constants';
import { AnswerType } from '../types';

interface ResultViewProps {
  totalScore: number;
  userAnswers: { questionId: number, type: AnswerType }[];
  onRestart: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ totalScore, userAnswers, onRestart }) => {
  const maxScore = 40;
  
  const getRoadmap = () => {
    if (totalScore >= 35) {
      return {
        title: "Elite Certified Manager",
        rank: "Master of Subtle Excellence",
        judgment: "You are ready to own the floor on the busiest Saturday nights. You understand that profit is made in the 'grey areas' of negotiation, subtle pacing, and mastering guest psychology.",
        isElite: true
      };
    } else if (totalScore >= 25) {
      return {
        title: "Standard Manager",
        rank: "Rule-Based Leadership",
        judgment: "You are a reliable rule-follower. You protect the restaurant from basic mistakes, but you are leaving significant revenue on the table by not being flexible enough with walk-ins.",
        isElite: false
      };
    } else {
      return {
        title: "Novice Floor Manager",
        rank: "Reactive Leadership",
        judgment: "You are letting the 'busy-ness' of the shift control you. Focus on communication, proactive floor-pacing, and anticipating bottlenecks before they collapse your dining room.",
        isElite: false
      };
    }
  };

  const roadmap = getRoadmap();
  
  // Identify suboptimal answers
  const missteps = userAnswers.filter(ans => ans.type !== AnswerType.EXCELLENCE);

  // Identify Excellence choices in the review section (16-20)
  const avoidedReviews = QUESTIONS.slice(15, 20).filter(q => {
    const answer = userAnswers.find(a => a.questionId === q.id);
    return answer?.type === AnswerType.EXCELLENCE;
  }).map(q => q.scenario.split('Situation:')[0].replace('Review:', '').trim());

  return (
    <div className="max-w-4xl mx-auto w-full px-6 py-12 animate-in fade-in duration-1000">
      <div className="card-material p-8 md:p-16 shadow-lg bg-white border border-gray-200 rounded-3xl">
        
        {/* Audit Header */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-100 pb-12 mb-12 gap-8">
            <div className="text-center md:text-left space-y-2">
                <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-gray-500">Brasão Saturday Night Certification</h4>
                <h2 className="text-4xl md:text-5xl text-black font-extrabold uppercase tracking-tight leading-none">{roadmap.title}</h2>
                <p className="text-[#1A73E8] font-bold uppercase tracking-[0.1em] text-sm">{roadmap.rank}</p>
            </div>
            <div className="flex flex-col items-center">
                <div className="text-7xl font-black text-black leading-none">{totalScore}<span className="text-xl text-gray-200">/{maxScore}</span></div>
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold mt-2 text-gray-500">Executive Index</span>
            </div>
        </div>
        
        {/* Certification Feedback */}
        <div className="mb-16 space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest border-b border-gray-50 pb-2 inline-block text-black">Audit Feedback</h3>
            <p className="text-xl md:text-2xl font-medium text-gray-800 leading-relaxed">
              "{roadmap.judgment}"
            </p>
        </div>

        {/* Suboptimal Decisions Highlight */}
        {missteps.length > 0 && (
          <div className="mb-16 space-y-12">
            <div className="bg-red-50 border border-red-100 p-8 rounded-2xl">
                <h3 className="text-xs font-black uppercase tracking-widest mb-4 text-red-600">Suboptimal Decision Review</h3>
                <p className="text-sm text-red-700 font-bold">
                  You missed the Excellence standard in {missteps.length} scenarios. Below is a breakdown of your mistakes vs. the brand logic.
                </p>
            </div>

            <div className="space-y-16">
              {missteps.map((ans, idx) => {
                const q = QUESTIONS.find(question => question.id === ans.questionId);
                const chosenOption = q?.options.find(opt => opt.type === ans.type);
                const excellenceOption = q?.options.find(opt => opt.type === AnswerType.EXCELLENCE);
                
                return (
                  <div key={idx} className="border-l-4 border-red-500 pl-8 space-y-8 animate-in fade-in duration-500">
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Scenario #{q?.id}</h4>
                      <h5 className="text-xl font-extrabold text-black uppercase tracking-tight leading-tight">{q?.question}</h5>
                      <p className="text-sm text-gray-500 mt-2 italic">"{q?.scenario}"</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* USER WRONG ANSWER */}
                      <div className="space-y-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <span className="bg-red-600 text-white text-[9px] px-2 py-1 rounded font-black uppercase tracking-widest">Your Suboptimal Choice</span>
                        <p className="text-lg font-bold text-gray-800 leading-snug">
                          {chosenOption?.description}
                        </p>
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs font-bold text-red-600 uppercase tracking-widest mb-1">Brand Risk:</p>
                          <p className="text-sm text-gray-600 leading-relaxed italic">
                            {chosenOption?.explanation}
                          </p>
                        </div>
                      </div>

                      {/* CORRECT EXCELLENCE ANSWER */}
                      <div className="space-y-4 bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <span className="bg-[#1A73E8] text-white text-[9px] px-2 py-1 rounded font-black uppercase tracking-widest">The Excellence Standard</span>
                        <p className="text-lg font-bold text-[#1A73E8] leading-snug">
                          {excellenceOption?.description}
                        </p>
                        <div className="pt-4 border-t border-blue-200">
                          <p className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest mb-1">Strategic DNA:</p>
                          <p className="text-sm text-gray-700 font-medium leading-relaxed">
                            {excellenceOption?.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Avoided Reviews Section */}
        {avoidedReviews.length > 0 && (
          <div className="mb-16 bg-blue-50 border border-blue-100 p-8 rounded-2xl">
            <h3 className="text-xs font-black uppercase tracking-widest mb-6 text-[#1A73E8]">Reviews Avoided Through Excellence</h3>
            <div className="space-y-4">
              {avoidedReviews.map((review, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <p className="text-gray-700 font-bold text-sm">"{review}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10 Steps to Excellence section */}
        <div className="bg-gray-50 border border-gray-100 p-8 md:p-12 mb-16 rounded-2xl">
            <h3 className="text-2xl font-black text-black mb-10 uppercase tracking-tight">10 Steps to Excellence</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {TEN_STEPS_TO_EXCELLENCE.map((step, idx) => {
                const [title, desc] = step.split(': ');
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <span className="text-[#1A73E8] font-black text-sm">{idx + 1}.</span>
                      <h5 className="text-xs font-black uppercase tracking-tight text-black">{title}</h5>
                    </div>
                    <p className="text-[12px] font-medium text-gray-500 pl-6 leading-snug">{desc}</p>
                  </div>
                );
              })}
            </div>
        </div>

        {/* Final Statement */}
        <div className="text-center space-y-10 border-t border-gray-50 pt-16">
            <div className="max-w-2xl mx-auto">
              <p className="text-lg font-bold italic text-gray-900 leading-snug">
                "Boss, every time we turn away a table that drove an hour to get here, we aren't just losing a meal; we are losing the $2,000 they would have spent over the next year as regulars."
              </p>
            </div>
            
            <button
              onClick={onRestart}
              className="btn-material px-16 py-6 text-sm uppercase tracking-[0.2em]"
            >
              Restart Simulation
            </button>
            
            <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-300">Authorized Personnel &bull; Brasão Executive Floor Audit</p>
        </div>
      </div>
    </div>
  );
};

export default ResultView;