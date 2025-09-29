import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Clock } from 'lucide-react';

interface TimerProps {
  duration: number; // in seconds
  onTimeUp: () => void;
  isActive: boolean;
  className?: string;
}

export default function Timer({ duration, onTimeUp, isActive, className = '' }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (isActive && !hasStarted) {
      setHasStarted(true);
      setTimeLeft(duration);
    }
  }, [isActive, hasStarted, duration]);

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeLeft, onTimeUp]);

  const progress = ((duration - timeLeft) / duration) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const getColorClass = () => {
    if (timeLeft <= duration * 0.2) return 'text-destructive';
    if (timeLeft <= duration * 0.5) return 'text-chart-3';
    return 'text-foreground';
  };

  const getProgressColor = () => {
    if (timeLeft <= duration * 0.2) return 'bg-destructive';
    if (timeLeft <= duration * 0.5) return 'bg-chart-3';
    return 'bg-primary';
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Time Remaining</span>
        </div>
        <div className={`font-mono text-lg font-semibold ${getColorClass()}`} data-testid="timer-display">
          {minutes}:{seconds.toString().padStart(2, '0')}
        </div>
      </div>
      <div className="relative">
        <Progress value={progress} className="h-2" />
        <div 
          className={`absolute top-0 left-0 h-2 rounded-full transition-all duration-1000 ${getProgressColor()}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}