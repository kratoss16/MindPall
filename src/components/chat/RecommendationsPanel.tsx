import React from 'react';
import { useChat } from '@/context/ChatContext';
import { getRecommendations, getEmergencyResources, getDisclaimer } from '@/data/recommendations';
import RecommendationCard from './RecommendationCard';
import { AlertTriangle, RotateCcw, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserProfile } from '@/types/chat';

const RecommendationsPanel: React.FC = () => {
  const { state, resetChat } = useChat();
  const { userProfile, assessmentResult } = state;
  
  if (!assessmentResult) return null;

  const profile = userProfile as UserProfile;
  const recommendations = getRecommendations(
    profile.concern || 'other',
    assessmentResult.level,
    profile.ageGroup || 'adult'
  );

  const levelColors = {
    mild: 'from-green to-blue',
    moderate: 'from-amber to-blue',
    high: 'from-amber to-amber-light'
  };

  const levelLabels = {
    mild: 'Mild',
    moderate: 'Moderate',
    high: 'High'
  };

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-up">
      {/* Assessment Summary */}
      <div className="bg-card rounded-2xl p-5 shadow-card">
        <h2 className="font-display font-bold text-xl text-foreground mb-4">
          Your Wellness Summary
        </h2>
        
        <div className="flex items-center gap-4 mb-4">
          <div className={cn(
            "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-primary-foreground font-bold text-xl",
            levelColors[assessmentResult.level]
          )}>
            {assessmentResult.score}%
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Distress Level</p>
            <p className={cn(
              "font-semibold text-lg",
              assessmentResult.level === 'high' ? 'text-destructive' : 'text-foreground'
            )}>
              {levelLabels[assessmentResult.level]}
            </p>
          </div>
        </div>

        {assessmentResult.level === 'high' && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 mb-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-destructive mb-2">
                  Please Consider Professional Support
                </p>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  Your responses suggest you may benefit from speaking with a mental health professional. 
                  This is a sign of strength, not weakness.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recommendations */}
      <div>
        <h3 className="font-display font-semibold text-lg text-foreground mb-4 px-1">
          Personalized Recommendations
        </h3>
        <div className="space-y-3">
          {recommendations.map((rec, index) => (
            <RecommendationCard
              key={rec.title}
              {...rec}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Emergency Resources */}
      {assessmentResult.level === 'high' && (
        <div className="bg-blue-light rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <PhoneCall className="w-5 h-5 text-blue-dark" />
            <h3 className="font-semibold text-foreground">Crisis Resources</h3>
          </div>
          <div className="text-sm text-foreground/80 space-y-2">
            <p>🆘 <strong>National Suicide Prevention Lifeline (US):</strong> 988</p>
            <p>📱 <strong>Crisis Text Line:</strong> Text HOME to 741741</p>
            <p className="text-xs mt-3 text-muted-foreground">
              Help is available 24/7. You are not alone.
            </p>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-muted/50 rounded-2xl p-4 text-center">
        <p className="text-xs text-muted-foreground leading-relaxed">
          ⚠️ This chatbot provides emotional support and wellness guidance. 
          It is <strong>not a replacement</strong> for professional mental health care.
        </p>
      </div>

      {/* Reset Button */}
      <Button
        onClick={resetChat}
        variant="outline"
        className="w-full rounded-full border-2 border-blue text-blue-dark hover:bg-blue-light"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Start New Conversation
      </Button>
    </div>
  );
};

// Helper to import cn
import { cn } from '@/lib/utils';

export default RecommendationsPanel;
