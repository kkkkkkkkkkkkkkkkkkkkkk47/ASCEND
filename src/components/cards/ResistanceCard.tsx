import { AlertTriangle, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResistanceCardProps {
  pattern: string;
  suggestion: string;
  className?: string;
}

export function ResistanceCard({ pattern, suggestion, className }: ResistanceCardProps) {
  return (
    <div className={cn('glass-card p-5 border-l-4 border-l-amber-500/50', className)}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="label-mono text-amber-400">Resistance</span>
            <TrendingDown className="w-4 h-4 text-amber-400" />
          </div>
          
          <p className="text-[#F4F4F5] font-medium mb-2">
            {pattern}
          </p>
          
          <p className="text-sm text-[#A7A7AD]">
            {suggestion}
          </p>
        </div>
      </div>
    </div>
  );
}
