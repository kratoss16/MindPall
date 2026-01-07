import React from "react";
import { useChat } from "@/context/ChatContext";
import { RotateCcw, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ChatHeader: React.FC = () => {
  const { state, resetChat } = useChat();
  const { userProfile, currentPhase } = state;

  const phaseLabels: Record<string, string> = {
    onboarding: "Getting to know you",
    assessment: "Understanding your feelings",
    results: "Your results",
    recommendations: "Personalized support",
  };

  return (
    <header className="top-0 z-10 sticky flex justify-between items-center bg-card/80 backdrop-blur-sm px-4 py-3 border-border border-b">
      <div className="flex items-center gap-3">
        <div className="flex justify-center items-center bg-gradient-to-br from-blue to-blue-dark shadow-soft rounded-xl w-10 h-10">
          <img
            src="/favicon1.png"
            alt="MindPal logo"
            className="w-6 h-6 object-contain"
          />
        </div>
        <div>
          <h1 className="font-display font-bold text-foreground">MindPal</h1>
          <p className="text-muted-foreground text-xs">
            {userProfile.name
              ? `${phaseLabels[currentPhase]}`
              : "Your wellness companion"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-secondary rounded-full text-muted-foreground hover:text-foreground"
            >
              <Info className="w-5 h-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-xs text-center">
            <p className="text-xs">
              This is a supportive chatbot for emotional wellness. Not a
              replacement for professional care.
            </p>
          </TooltipContent>
        </Tooltip>

        {state.messages.length > 0 && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={resetChat}
                className="hover:bg-secondary rounded-full text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p className="text-xs">Start over</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </header>
  );
};

export default ChatHeader;
