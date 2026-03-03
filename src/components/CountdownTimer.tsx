import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";

const CountdownTimer = () => {
  const getLaunchDate = () => {
    return new Date(2026, 2, 1, 12, 0, 0, 0); // March 1, 2026 at 12:00 PM
  };

  const [launchDate] = useState(getLaunchDate);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const fireConfetti = useCallback(() => {
    confetti({
      particleCount: 30,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 },
      colors: ["#e53e3e", "#ecc94b", "#48bb78", "#e53e3e"],
    });
    confetti({
      particleCount: 30,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 },
      colors: ["#e53e3e", "#ecc94b", "#48bb78", "#e53e3e"],
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate.getTime() - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [launchDate]);

  useEffect(() => {
    fireConfetti();
    const interval = setInterval(fireConfetti, 5000);
    return () => clearInterval(interval);
  }, [fireConfetti]);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-secondary" />
          <span className="text-sm font-semibold tracking-widest uppercase text-secondary">
            Grand Launch Countdown
          </span>
          <Sparkles className="w-5 h-5 text-secondary" />
        </div>

        <div className="flex justify-center gap-3 md:gap-5">
          {timeUnits.map((unit) => (
            <motion.div
              key={unit.label}
              className="flex flex-col items-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="bg-primary text-primary-foreground rounded-xl w-16 h-16 md:w-20 md:h-20 flex items-center justify-center shadow-lg animate-pulse-glow">
                <span className="text-2xl md:text-4xl font-mono font-bold tracking-tight tabular-nums">
                  {String(unit.value).padStart(2, "0")}
                </span>
              </div>
              <span className="text-xs md:text-sm font-medium text-muted-foreground mt-2">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default CountdownTimer;
