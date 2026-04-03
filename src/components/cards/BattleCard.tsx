import { Check, Clock, Target, Dumbbell, BookOpen, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Battle } from '@/types';

interface BattleCardProps {
  battle: Battle;
  onComplete: () => void;
  onUncomplete: () => void;
  className?: string;
}

const difficultyColors = {
  easy: 'text-emerald-400 bg-emerald-500/15',
  medium: 'text-amber-400 bg-amber-500/15',
  hard: 'text-orange-400 bg-orange-500/15',
  extreme: 'text-red-400 bg-red-500/15',
};

const categoryIcons = {
  discipline: Dumbbell,
  path: Target,
  challenge: AlertCircle,
  reflection: BookOpen,
};

export function BattleCard({ battle, onComplete, onUncomplete, className }: BattleCardProps) {
  const CategoryIcon = categoryIcons[battle.category];
  
  return (
    <div
      className={cn(
        'glass-card p-4 transition-all duration-200 group',
        battle.completed && 'opacity-60',
        className
      )}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={battle.completed ? onUncomplete : onComplete}
          className={cn(
            'w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-200',
            battle.completed
              ? 'bg-[#B8B4F5] border-[#B8B4F5]'
              : 'border-white/20 hover:border-[#B8B4F5]/50'
          )}
        >
          {battle.completed && <Check className="w-4 h-4 text-[#0B0B0D]" />}
        </button>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={cn(
              'font-medium text-[#F4F4F5] truncate',
              battle.completed && 'line-through text-[#A7A7AD]'
            )}>
              {battle.title}
            </h3>
            <span className={cn(
              'px-2 py-0.5 rounded-full text-xs font-medium capitalize',
              difficultyColors[battle.difficulty]
            )}>
              {battle.difficulty}
            </span>
          </div>
          
          <p className="text-sm text-[#A7A7AD] line-clamp-2">
            {battle.description}
          </p>
          
          <div className="mt-2 flex items-center gap-4 text-xs text-[#A7A7AD]">
            {battle.timeBlock && (
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{battle.timeBlock}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <CategoryIcon className="w-3.5 h-3.5" />
              <span className="capitalize">{battle.category}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
