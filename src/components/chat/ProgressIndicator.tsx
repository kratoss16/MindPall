import React from 'react';
import { useChat } from '@/context/ChatContext';
import { cn } from '@/lib/utils';

const ProgressIndicator: React.FC = () => {
  const { state, getQuestions } = useChat();
  const { currentPhase, currentQuestionIndex, onboardingStep } = state;

  const phases = [
    { key: 'onboarding', label: 'Getting Started' },
    { key: 'assessment', label: 'Assessment' },
    { key: 'recommendations', label: 'Support' }
  ];

  const getCurrentPhaseIndex = () => {
    if (currentPhase === 'onboarding') return 0;
    if (currentPhase === 'assessment') return 1;
    return 2;
  };

  const getProgress = () => {
    const phaseIndex = getCurrentPhaseIndex();
    
    if (currentPhase === 'onboarding') {
      const steps = ['welcome', 'name', 'age', 'gender', 'concern', 'complete'];
      const stepIndex = steps.indexOf(onboardingStep);
      return { phase: phaseIndex, progress: ((stepIndex + 1) / steps.length) * 100 };
    }
    
    if (currentPhase === 'assessment') {
      const questions = getQuestions();
      return { phase: phaseIndex, progress: ((currentQuestionIndex + 1) / questions.length) * 100 };
    }
    
    return { phase: phaseIndex, progress: 100 };
  };

  const { phase, progress } = getProgress();

  return (
    <div className="px-4 py-2 bg-muted/30">
      <div className="flex items-center justify-between mb-2">
        {phases.map((p, i) => (
          <React.Fragment key={p.key}>
            <div className="flex items-center gap-2">
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
                i < phase 
                  ? "bg-blue text-primary-foreground" 
                  : i === phase 
                    ? "bg-blue/30 text-blue-dark border-2 border-blue" 
                    : "bg-muted text-muted-foreground"
              )}>
                {i < phase ? '✓' : i + 1}
              </div>
              <span className={cn(
                "text-xs font-medium hidden sm:block",
                i <= phase ? "text-foreground" : "text-muted-foreground"
              )}>
                {p.label}
              </span>
            </div>
            {i < phases.length - 1 && (
              <div className={cn(
                "flex-1 h-0.5 mx-2",
                i < phase ? "bg-blue" : "bg-muted"
              )} />
            )}
          </React.Fragment>
        ))}
      </div>
      
      {/* Current phase progress bar */}
      <div className="h-1 bg-muted rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue to-green rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressIndicator;
