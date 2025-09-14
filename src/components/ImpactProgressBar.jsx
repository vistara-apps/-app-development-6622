import React from 'react';

const ImpactProgressBar = ({ 
  title, 
  current, 
  target, 
  unit = '', 
  variant = 'active' 
}) => {
  const percentage = Math.min((current / target) * 100, 100);
  const isCompleted = variant === 'completed' || percentage >= 100;

  return (
    <div className="bg-surface rounded-lg p-md shadow-card">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-medium text-gray-900">{title}</h4>
        <span className={`text-sm font-semibold ${isCompleted ? 'text-accent' : 'text-primary'}`}>
          {Math.round(percentage)}%
        </span>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div 
          className={`h-2 rounded-full transition-all duration-500 ${
            isCompleted ? 'bg-accent' : 'bg-primary'
          }`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>{current.toLocaleString()} {unit}</span>
        <span>Goal: {target.toLocaleString()} {unit}</span>
      </div>
    </div>
  );
};

export default ImpactProgressBar;