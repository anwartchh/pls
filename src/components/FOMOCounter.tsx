import { useState, useEffect } from 'react';

const FOMOCounter = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 47,
    seconds: 15
  });

  useEffect(() => {

    // Countdown timer
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Reset timer
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => {
      clearInterval(timerInterval);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-primary p-4">
      <div className="container mx-auto flex justify-center items-center text-primary-foreground">
        <div className="flex items-center gap-2">
          <span className="text-accent font-bold">⏰</span>
          <span className="font-semibold">
            Offer ends in: {String(timeLeft.hours).padStart(2, '0')}:
            {String(timeLeft.minutes).padStart(2, '0')}:
            {String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FOMOCounter;