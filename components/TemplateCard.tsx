import React from 'react';
import { PromptTemplate } from '../types';
import { Icon } from './Icon';

interface TemplateCardProps {
  template: PromptTemplate;
  isSelected: boolean;
  onSelect: (template: PromptTemplate) => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(template)}
      className={`
        w-full text-left p-4 rounded-xl border transition-all duration-200 group relative overflow-hidden
        ${isSelected 
          ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]' 
          : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/50'}
      `}
    >
      <div className="flex items-start gap-4">
        <div className={`
          p-3 rounded-lg transition-colors
          ${isSelected ? 'bg-blue-500 text-white' : 'bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700 group-hover:text-zinc-200'}
        `}>
          <Icon name={template.icon} size={24} />
        </div>
        <div>
          <h3 className={`font-semibold mb-1 ${isSelected ? 'text-blue-400' : 'text-zinc-200'}`}>
            {template.name}
          </h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            {template.description}
          </p>
        </div>
      </div>
    </button>
  );
};
