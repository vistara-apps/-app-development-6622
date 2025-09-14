import React, { useState } from 'react';
import { Heart, Leaf, GraduationCap, Stethoscope, Home, Users } from 'lucide-react';

const valueOptions = [
  { id: 'environment', label: 'Environment', icon: Leaf, color: 'bg-green-500' },
  { id: 'education', label: 'Education', icon: GraduationCap, color: 'bg-blue-500' },
  { id: 'health', label: 'Health', icon: Stethoscope, color: 'bg-red-500' },
  { id: 'housing', label: 'Housing', icon: Home, color: 'bg-orange-500' },
  { id: 'community', label: 'Community', icon: Users, color: 'bg-purple-500' },
  { id: 'humanitarian', label: 'Humanitarian', icon: Heart, color: 'bg-pink-500' }
];

const ValueSelector = ({ variant = 'multiple', onSelectionChange, selectedValues = [] }) => {
  const [selected, setSelected] = useState(selectedValues);

  const handleToggle = (valueId) => {
    let newSelected;
    
    if (variant === 'single') {
      newSelected = [valueId];
    } else {
      newSelected = selected.includes(valueId)
        ? selected.filter(id => id !== valueId)
        : [...selected, valueId];
    }
    
    setSelected(newSelected);
    onSelectionChange?.(newSelected);
  };

  return (
    <div className="bg-surface p-md rounded-lg shadow-card">
      <h3 className="text-lg font-semibold mb-md text-gray-900">
        What causes matter to you?
      </h3>
      <div className="grid grid-cols-2 gap-sm">
        {valueOptions.map((value) => {
          const Icon = value.icon;
          const isSelected = selected.includes(value.id);
          
          return (
            <button
              key={value.id}
              onClick={() => handleToggle(value.id)}
              className={`
                p-md rounded-md border-2 transition-all duration-150 flex flex-col items-center gap-2
                ${isSelected 
                  ? 'border-primary bg-primary/10 text-primary' 
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }
              `}
            >
              <div className={`w-8 h-8 ${value.color} rounded-lg flex items-center justify-center`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium">{value.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ValueSelector;