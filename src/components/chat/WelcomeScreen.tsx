import React from "react";
import { Button } from "@/components/ui/button";
import { Heart, Shield, Sparkles } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col justify-center items-center p-6 min-h-screen text-center">
      {/* Floating orbs for calm effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="top-20 left-10 absolute bg-blue/20 blur-3xl rounded-full w-32 h-32 animate-float" />
        <div
          className="top-40 right-20 absolute bg-green/15 blur-3xl rounded-full w-40 h-40 animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="bottom-32 left-1/4 absolute bg-blue-light blur-3xl rounded-full w-36 h-36 animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="z-10 relative max-w-lg">
        {/* Logo/Icon */}
        <div className="flex justify-center items-center bg-gradient-to-br from-blue to-blue-dark shadow-float mx-auto mb-8 rounded-3xl w-24 h-24 animate-breathe">
          <img
            src="/favicon1.png"
            alt="MindPal"
            className="w-12 h-12 object-contain"
          />
        </div>

        <h1 className="mb-4 font-display font-bold text-foreground text-4xl md:text-5xl">
          <span className="text-gradient">MindPal</span>
        </h1>

        <p className="mb-8 text-muted-foreground text-lg leading-relaxed">
          Your compassionate companion for emotional wellness. Let's take this
          journey together, one conversation at a time.
        </p>

        {/* Features */}
        <div className="gap-4 grid grid-cols-3 mb-10">
          <div className="flex flex-col items-center bg-card/50 backdrop-blur-sm p-4 rounded-2xl">
            <div className="flex justify-center items-center bg-blue-light mb-2 rounded-xl w-12 h-12">
              <Heart className="w-6 h-6 text-blue-dark" />
            </div>
            <span className="font-medium text-foreground text-sm">
              Empathetic
            </span>
          </div>
          <div className="flex flex-col items-center bg-card/50 backdrop-blur-sm p-4 rounded-2xl">
            <div className="flex justify-center items-center bg-green-light mb-2 rounded-xl w-12 h-12">
              <Shield className="w-6 h-6 text-green-dark" />
            </div>
            <span className="font-medium text-foreground text-sm">Private</span>
          </div>
          <div className="flex flex-col items-center bg-card/50 backdrop-blur-sm p-4 rounded-2xl">
            <div className="flex justify-center items-center bg-amber-light mb-2 rounded-xl w-12 h-12">
              <Sparkles className="w-6 h-6 text-amber" />
            </div>
            <span className="font-medium text-foreground text-sm">
              Personalized
            </span>
          </div>
        </div>

        <Button
          onClick={onStart}
          size="lg"
          className="bg-gradient-to-r from-blue hover:from-blue-dark to-blue-dark hover:to-blue shadow-float py-6 rounded-full w-full max-w-xs font-semibold text-primary-foreground text-lg hover:scale-105 active:scale-95 transition-all duration-300"
        >
          Begin Your Journey
        </Button>

        {/* Disclaimer */}
        <p className="mx-auto mt-8 max-w-sm text-muted-foreground text-xs leading-relaxed">
          ⚠️ This chatbot provides emotional support and is not a replacement
          for professional mental health care. If you're in crisis, please
          contact emergency services.
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
