import React from 'react';
import { ExternalLink, TrendingUp } from 'lucide-react';
import DonationButton from './DonationButton';

const CharityCard = ({ charity, variant = 'default', onDonate }) => {
  const cardClass = variant === 'small' 
    ? 'bg-surface rounded-md shadow-card p-sm' 
    : 'bg-surface rounded-lg shadow-card p-md';

  return (
    <div className={`${cardClass} animate-slide-up`}>
      {/* Charity Header */}
      <div className="flex items-start justify-between mb-md">
        <div className="flex-1">
          <h3 className={`font-semibold text-gray-900 ${variant === 'small' ? 'text-sm' : 'text-lg'}`}>
            {charity.name}
          </h3>
          <p className={`text-gray-600 ${variant === 'small' ? 'text-xs' : 'text-sm'} mt-1`}>
            {charity.impactArea}
          </p>
        </div>
        <div className="flex items-center gap-1 text-accent">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">{charity.recommendationScore}%</span>
        </div>
      </div>

      {/* Description */}
      <p className={`text-gray-700 mb-md ${variant === 'small' ? 'text-xs' : 'text-sm'}`}>
        {charity.description}
      </p>

      {/* Impact Metric */}
      <div className="bg-accent/10 rounded-md p-sm mb-md">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          <span className={`text-gray-800 font-medium ${variant === 'small' ? 'text-xs' : 'text-sm'}`}>
            Impact: {charity.impactMetric}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <a 
          href={charity.website} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span className="text-sm">Learn More</span>
        </a>
        
        <DonationButton 
          variant="primary" 
          onClick={() => onDonate?.(charity)}
          className={variant === 'small' ? 'text-sm px-3 py-1' : ''}
        >
          Donate Now
        </DonationButton>
      </div>
    </div>
  );
};

export default CharityCard;