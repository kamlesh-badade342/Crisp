import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Send, Bot, User } from 'lucide-react';
import Timer from './Timer';

interface Message {
  id: string;
  content: string;
  type: 'ai' | 'user';
  timestamp: Date;
}

interface Question {
  id: string;
  content: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeLimit: number;
}

interface ChatInterfaceProps {
  currentQuestion?: Question;
  messages: Message[];
  onSendMessage: (message: string) => void;
  onTimeUp: () => void;
  isInterviewActive: boolean;
  questionNumber?: number;
  totalQuestions?: number;
}

export default function ChatInterface({ 
  currentQuestion, 
  messages, 
  onSendMessage, 
  onTimeUp, 
  isInterviewActive,
  questionNumber = 1,
  totalQuestions = 6
}: ChatInterfaceProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-chart-2 text-white';
      case 'Medium': return 'bg-chart-3 text-white';
      case 'Hard': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[80vh]">
      {/* Progress Header */}
      {isInterviewActive && currentQuestion && (
        <div className="p-4 border-b border-border bg-card">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Question {questionNumber} of {totalQuestions}</span>
              <Badge className={getDifficultyColor(currentQuestion.difficulty)}>
                {currentQuestion.difficulty}
              </Badge>
            </div>
          </div>
          <Timer 
            duration={currentQuestion.timeLimit}
            isActive={isInterviewActive}
            onTimeUp={onTimeUp}
          />
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" data-testid="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.type === 'ai' && (
              <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
            <Card className={`max-w-[80%] ${message.type === 'user' ? 'bg-primary text-primary-foreground' : ''}`}>
              <CardContent className="p-3">
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </CardContent>
            </Card>
            {message.type === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isInterviewActive ? "Type your answer..." : "Chat is disabled"}
            disabled={!isInterviewActive}
            className="flex-1"
            data-testid="chat-input"
          />
          <Button 
            onClick={handleSend}
            disabled={!inputValue.trim() || !isInterviewActive}
            size="icon"
            data-testid="send-button"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}