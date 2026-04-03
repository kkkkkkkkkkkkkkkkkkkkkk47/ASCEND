import { Flame, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
  className?: string;
}

export function StreakCard({ currentStreak, longestStreak, className }: StreakCardProps) {
  // Generate last 14 days for the streak visualization
  const days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - i));
    return {
      date: date.toISOString().split('T')[0],
      day: date.toLocaleDateString('en-US', { weekday: 'narrow' }),
      active: i >= 14 - currentStreak,
    };
  });
  
  return (
    <div className={cn('glass-panel p-6', className)}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center">
          <Flame className="w-5 h-5 text-orange-400" />
        </div>
        <span className="label-mono">Discipline Streak</span>
      </div>
      
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-4xl font-bold text-[#F4F4F5]">{currentStreak}</span>
        <span className="text-sm text-[#A7A7AD]">days</span>
      </div>
      
      {/* Streak Visual */}
      <div className="flex gap-1.5">
        {days.map((day, i) => (
          <div
            key={i}
            className={cn(
              'flex-1 h-8 rounded-md flex items-center justify-center text-xs font-medium transition-colors',
              day.active
                ? 'bg-orange-500/25 text-orange-300'
                : 'bg-white/[0.04] text-[#A7A7AD]'
            )}
            title={day.date}
          >
            {day.day}
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-[#A7A7AD]">Longest: {longestStreak} days</span>
        <div className="flex items-center gap-1 text-[#A7A7AD]">
          <Calendar className="w-4 h-4" />
          <span>Last 14 days</span>
        </div>
      </div>
    </div>
  );
}
