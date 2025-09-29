import { useState } from 'react';
import WelcomeBackModal from '../WelcomeBackModal';
import { Button } from '@/components/ui/button';

const mockSession = {
  candidateName: 'John Doe',
  currentQuestion: 3,
  totalQuestions: 6,
  timeRemaining: 45,
  lastSaved: new Date(Date.now() - 30 * 60 * 1000) // 30 minutes ago
};

export default function WelcomeBackModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <Button onClick={() => setIsOpen(true)}>
          Show Welcome Back Modal
        </Button>
        <p className="text-sm text-muted-foreground">
          This modal appears when a user returns to an unfinished interview
        </p>
      </div>
      
      <WelcomeBackModal
        isOpen={isOpen}
        session={mockSession}
        onResume={() => {
          console.log('Resuming interview');
          setIsOpen(false);
        }}
        onStartNew={() => {
          console.log('Starting new interview');
          setIsOpen(false);
        }}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}