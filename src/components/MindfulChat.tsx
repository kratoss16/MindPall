import React, { useEffect, useRef } from 'react';
import { useChat } from '@/context/ChatContext';
import ChatHeader from './chat/ChatHeader';
import ChatBubble from './chat/ChatBubble';
import ChatInput from './chat/ChatInput';
import TypingIndicator from './chat/TypingIndicator';
import WelcomeScreen from './chat/WelcomeScreen';
import RecommendationsPanel from './chat/RecommendationsPanel';
import ProgressIndicator from './chat/ProgressIndicator';

const MindfulChat: React.FC = () => {
  const { state, dispatch, sendUserMessage, selectOption } = useChat();
  const { messages, isTyping, currentPhase, onboardingStep } = state;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Start the conversation when moving past welcome
  const handleStart = () => {
    dispatch({ type: 'SET_ONBOARDING_STEP', payload: 'name' });
    dispatch({ type: 'SET_TYPING', payload: true });
    
    setTimeout(() => {
      dispatch({ type: 'SET_TYPING', payload: false });
      dispatch({
        type: 'ADD_MESSAGE',
        payload: {
          id: 'welcome-msg',
          type: 'bot',
          content: "Hello, and welcome! 💚\n\nI'm here to listen and support you. Before we begin, I'd love to know what to call you.\n\nWhat's your name?",
          timestamp: new Date(),
          inputType: 'text'
        }
      });
    }, 1000);
  };

  // Show welcome screen if no messages and at welcome step
  if (messages.length === 0 && onboardingStep === 'welcome') {
    return <WelcomeScreen onStart={handleStart} />;
  }

  // Get the last message to determine input type
  const lastBotMessage = [...messages].reverse().find(m => m.type === 'bot');
  const inputType = lastBotMessage?.inputType;
  const showInput = inputType === 'text' || inputType === 'number';
  const showOptions = inputType === 'options' && lastBotMessage?.options;

  // Determine input placeholder
  const getPlaceholder = () => {
    if (inputType === 'number') return 'Enter your age...';
    if (onboardingStep === 'name') return 'Enter your name...';
    return 'Type your message...';
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <ChatHeader />
      
      {currentPhase !== 'recommendations' && <ProgressIndicator />}
      
      <div className="flex-1 overflow-y-auto scrollbar-calm">
        {currentPhase === 'recommendations' ? (
          <RecommendationsPanel />
        ) : (
          <div className="p-4 md:p-6 space-y-4 pb-24">
            {messages.map((message) => (
              <ChatBubble
                key={message.id}
                message={message}
                onOptionSelect={selectOption}
              />
            ))}
            
            {isTyping && <TypingIndicator />}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {currentPhase !== 'recommendations' && (showInput || (!showOptions && !isTyping)) && (
        <ChatInput
          onSend={sendUserMessage}
          placeholder={getPlaceholder()}
          inputType={inputType === 'number' ? 'number' : 'text'}
          disabled={isTyping}
        />
      )}
    </div>
  );
};

export default MindfulChat;
