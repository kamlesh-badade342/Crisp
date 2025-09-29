import { useState } from 'react';
import ChatInterface from '../ChatInterface';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  content: string;
  type: 'ai' | 'user';
  timestamp: Date;
}

export default function ChatInterfaceExample() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Welcome to your technical interview! I\'ll be asking you 6 questions about full-stack development. Let\'s start with an easy question:\n\nWhat is the difference between let, const, and var in JavaScript?',
      type: 'ai' as const,
      timestamp: new Date()
    }
  ]);
  const [isActive, setIsActive] = useState(true);

  const currentQuestion = {
    id: '1',
    content: 'What is the difference between let, const, and var in JavaScript?',
    difficulty: 'Easy' as const,
    timeLimit: 20
  };

  const handleSendMessage = (message: string) => {
    const newMessage = {
      id: Date.now().toString(),
      content: message,
      type: 'user' as const,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
    console.log('Sent message:', message);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        content: 'Good answer! Here\'s the next question: How does React\'s virtual DOM work?',
        type: 'ai' as const,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  return (
    <div className="h-[600px] max-w-2xl mx-auto border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Technical Interview</h3>
          <Button 
            size="sm" 
            variant={isActive ? 'destructive' : 'default'}
            onClick={() => setIsActive(!isActive)}
          >
            {isActive ? 'Pause' : 'Resume'}
          </Button>
        </div>
      </div>
      <ChatInterface
        currentQuestion={currentQuestion}
        messages={messages}
        onSendMessage={handleSendMessage}
        onTimeUp={() => {
          console.log('Time\'s up!');
          setIsActive(false);
        }}
        isInterviewActive={isActive}
        questionNumber={1}
        totalQuestions={6}
      />
    </div>
  );
}