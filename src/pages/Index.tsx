import React from 'react';
import { ChatProvider } from '@/context/ChatContext';
import MindfulChat from '@/components/MindfulChat';

const Index: React.FC = () => {
  return (
    <ChatProvider>
      <MindfulChat />
    </ChatProvider>
  );
};

export default Index;
