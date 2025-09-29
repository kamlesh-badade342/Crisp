import { useState } from 'react';
import Timer from '../Timer';
import { Button } from '@/components/ui/button';

export default function TimerExample() {
  const [isActive, setIsActive] = useState(false);
  const [duration, setDuration] = useState(20);

  return (
    <div className="p-6 max-w-md mx-auto space-y-4">
      <Timer 
        duration={duration}
        isActive={isActive}
        onTimeUp={() => {
          console.log('Time is up!');
          setIsActive(false);
        }}
      />
      <div className="flex gap-2">
        <Button 
          onClick={() => setIsActive(!isActive)}
          variant={isActive ? 'destructive' : 'default'}
        >
          {isActive ? 'Stop' : 'Start'}
        </Button>
        <Button 
          variant="outline"
          onClick={() => setDuration(20)}
        >
          Easy (20s)
        </Button>
        <Button 
          variant="outline"
          onClick={() => setDuration(60)}
        >
          Medium (60s)
        </Button>
        <Button 
          variant="outline"
          onClick={() => setDuration(120)}
        >
          Hard (120s)
        </Button>
      </div>
    </div>
  );
}