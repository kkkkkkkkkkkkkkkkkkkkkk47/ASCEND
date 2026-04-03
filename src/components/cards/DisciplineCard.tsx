import { Check, Flame, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Discipline } from '@/types';

interface DisciplineCardProps {
  discipline: Discipline;
  onComplete: () => void;
  onClick?: () => void;
  className?: string;
}

const difficultyColors = {
  easy: 'text-emerald-400',
  medium: 'text-amber-400',
  hard: 'text-orange-400',
  extreme: 'text-red-400',
};

const categoryLabels = {
  morning: 'Morning',
  deepwork: 'Deep Work',
  body: 'Body',
  mind: 'Mind',
  evening: 'Evening',
  social: 'Social',
};

export function DisciplineCard({ discipline, onComplete, onClick, className }: DisciplineCardProps) {
  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = discipline.logs.some(l => l.date === today && l.completed);
  
  return (
    <div
      onClick={onClick}
      className={cn(
        'glass-card p-5 cursor-pointer transition-all duration-200 group',
        'hover:border-[#B8B4F5]/30 hover:bg-white/[0.06]',
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-[#F4F4F5] group-hover:text-[#B8B4F5] transition-colors truncate">
              {discipline.title}
            </h3>
            <span className={cn('text-xs font-medium', difficultyColors[discipline.difficulty])}>
              {discipline.difficulty}
            </span>
          </div>
          <p className="text-xs text-[#A7A7AD]">{categoryLabels[discipline.category]}</p>
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
          className={cn(
            'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200',
            isCompletedToday
              ? 'bg-[#B8B4F5] text-[#0B0B0D]'
              : 'bg-white/[0.06] text-[#A7A7AD] hover:bg-[#B8B4F5]/20 hover:text-[#B8B4F5]'
          )}
        >
          <Check className="w-4 h-4" />
        </button>
      </div>
      
      <p className="text-sm text-[#A7A7AD] mb-4 line-clamp-2">
        {discipline.description}
      </p>
      
      {/* Stats */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5 text-[#A7A7AD]">
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>{discipline.currentStreak} day streak</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#A7A7AD]">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          <span>{discipline.completionRate}% rate</span>
        </div>
      </div>
    </div>
  );
}
