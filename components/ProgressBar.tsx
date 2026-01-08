import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex justify-between items-end">
        <span className="text-[12px] uppercase tracking-[0.4em] text-[#1A1A1A] font-black">Scenario {current} / {total}</span>
        <span className="text-[12px] uppercase tracking-[0.4em] text-[#000080] font-black">{Math.round(percentage)}% AUDITED</span>
      </div>
      <div className="h-1.5 w-full bg-[#1A1A1A]/5 rounded-full overflow-hidden">
        <div 
          className="h-full bg-[#000080] transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;