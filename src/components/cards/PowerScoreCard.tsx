import { TrendingUp, TrendingDown, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PowerScoreCardProps {
  score: number;
  change: number;
  className?: string;
}

export function PowerScoreCard({ score, change, className }: PowerScoreCardProps) {
  const isPositive = change >= 0;
  
  return (
    <div className={cn(
      'glass-panel p-6 relative overflow-hidden',
      className
    )}>
      {/* Background Glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#B8B4F5]/10 rounded-full blur-3xl" />
      
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#B8B4F5]/15 flex items-center justify-center">
            <Zap className="w-5 h-5 text-[#B8B4F5]" />
          </div>
          <span className="label-mono">Power Score</span>
        </div>
        
        <div className="flex items-baseline gap-3">
          <span className="text-5xl font-bold text-[#F4F4F5] tracking-tight">
            {score}
          </span>
          <div className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium',
            isPositive 
              ? 'bg-emerald-500/15 text-emerald-400' 
              : 'bg-red-500/15 text-red-400'
          )}>
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{isPositive ? '+' : ''}{change}</span>
          </div>
        </div>
        
        <p className="mt-3 text-sm text-[#A7A7AD]">
          Based on discipline consistency, battle completion, and reflection depth
        </p>
      </div>
    </div>
  );
}
