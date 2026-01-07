import React from "react";

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-3 animate-fade-up">
      <div className="flex flex-shrink-0 justify-center items-center bg-gradient-to-br from-sage to-teal shadow-soft rounded-full w-10 h-10">
        <img
          src="/favicon1.png"
          alt="MindPal logo"
          className="w-6 h-6 object-contain"
        />
      </div>
      <div className="bg-card shadow-soft px-4 py-3 rounded-2xl rounded-tl-md">
        <div className="flex items-center gap-1.5">
          <div className="bg-sage rounded-full w-2 h-2 typing-dot" />
          <div className="bg-sage rounded-full w-2 h-2 typing-dot" />
          <div className="bg-sage rounded-full w-2 h-2 typing-dot" />
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
