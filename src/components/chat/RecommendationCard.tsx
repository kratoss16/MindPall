import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  title: string;
  description: string;
  icon: string;
  category: string;
  index: number;
}

const categoryColors: Record<string, string> = {
  breathing: 'bg-blue-light border-blue',
  meditation: 'bg-green-light border-green',
  grounding: 'bg-slate-light border-slate',
  journaling: 'bg-amber-light border-amber',
  lifestyle: 'bg-secondary border-blue',
  affirmation: 'bg-accent border-green',
};

const RecommendationCard: React.FC<RecommendationCardProps> = ({
  title,
  description,
  icon,
  category,
  index
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className={cn(
        "rounded-2xl border-2 overflow-hidden transition-all duration-300 animate-fade-up shadow-soft hover:shadow-card",
        categoryColors[category] || 'bg-card border-border'
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <span className="text-xs text-muted-foreground capitalize">{category}</span>
          </div>
        </div>
        <div className="text-muted-foreground">
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>
      
      <div className={cn(
        "overflow-hidden transition-all duration-300",
        isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-4 pb-4 pt-0">
          <div className="bg-card/60 rounded-xl p-4">
            <p className="text-sm text-foreground leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
