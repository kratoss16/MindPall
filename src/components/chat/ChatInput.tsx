import React, { useState, KeyboardEvent } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ChatInputProps {
  onSend: (message: string) => void;
  placeholder?: string;
  inputType?: 'text' | 'number';
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ 
  onSend, 
  placeholder = "Type your message...",
  inputType = 'text',
  disabled = false
}) => {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (value.trim() && !disabled) {
      onSend(value.trim());
      setValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-center gap-2 p-4 bg-card/80 backdrop-blur-sm border-t border-border">
      <Input
        type={inputType}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 bg-secondary/50 border-0 rounded-full px-4 py-3 text-foreground placeholder:text-muted-foreground focus-visible:ring-blue focus-visible:ring-offset-0"
      />
      <Button
        onClick={handleSend}
        disabled={!value.trim() || disabled}
        size="icon"
        className="rounded-full w-12 h-12 bg-gradient-to-br from-blue to-blue-dark hover:from-blue-dark hover:to-blue text-primary-foreground shadow-soft transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
      >
        <Send className="w-5 h-5" />
      </Button>
    </div>
  );
};

export default ChatInput;
