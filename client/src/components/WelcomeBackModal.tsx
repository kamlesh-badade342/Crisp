import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Play, X } from 'lucide-react';

interface SavedSession {
  candidateName: string;
  currentQuestion: number;
  totalQuestions: number;
  timeRemaining: number;
  lastSaved: Date;
}

interface WelcomeBackModalProps {
  isOpen: boolean;
  session: SavedSession | null;
  onResume: () => void;
  onStartNew: () => void;
  onClose: () => void;
}

export default function WelcomeBackModal({ isOpen, session, onResume, onStartNew, onClose }: WelcomeBackModalProps) {
  if (!session) return null;

  const formatTimeRemaining = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="welcome-back-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Welcome Back!
          </DialogTitle>
          <DialogDescription>
            We found an unfinished interview session. Would you like to continue where you left off?
          </DialogDescription>
        </DialogHeader>

        <Card className="mt-4">
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Candidate:</span>
                <span className="text-sm font-medium">{session.candidateName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Progress:</span>
                <span className="text-sm font-medium">
                  Question {session.currentQuestion} of {session.totalQuestions}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Time Left:</span>
                <span className="text-sm font-medium font-mono">
                  {formatTimeRemaining(session.timeRemaining)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Saved:</span>
                <span className="text-sm font-medium">
                  {session.lastSaved.toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3 mt-6">
          <Button 
            onClick={onResume} 
            className="flex-1 flex items-center gap-2"
            data-testid="resume-button"
          >
            <Play className="w-4 h-4" />
            Resume Interview
          </Button>
          <Button 
            onClick={onStartNew} 
            variant="outline" 
            className="flex-1 flex items-center gap-2"
            data-testid="start-new-button"
          >
            <X className="w-4 h-4" />
            Start New
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}