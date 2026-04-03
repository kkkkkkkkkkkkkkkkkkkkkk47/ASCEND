import { Target, ChevronRight, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AscensionPath } from '@/types';

interface PathCardProps {
  path: AscensionPath;
  onClick?: () => void;
  className?: string;
}

const difficultyLabels = {
  initiate: 'Initiate',
  adept: 'Adept',
  master: 'Master',
  legend: 'Legend',
};

const difficultyColors = {
  initiate: 'text-emerald-400 bg-emerald-500/15',
  adept: 'text-amber-400 bg-amber-500/15',
  master: 'text-orange-400 bg-orange-500/15',
  legend: 'text-purple-400 bg-purple-500/15',
};

const categoryLabels = {
  intellect: 'Intellect',
  physical: 'Physical',
  financial: 'Financial',
  creative: 'Creative',
  social: 'Social',
  spiritual: 'Spiritual',
};

export function PathCard({ path, onClick, className }: PathCardProps) {
  const completedMilestones = path.milestones.filter(m => m.completed).length;
  const totalMilestones = path.milestones.length;
  
  return (
    <div
      onClick={onClick}
      className={cn(
        'glass-card p-5 cursor-pointer transition-all duration-200 group',
        !path.isLocked && 'hover:border-[#B8B4F5]/30 hover:bg-white/[0.06]',
        path.isLocked && 'opacity-60 cursor-not-allowed',
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            'w-10 h-10 rounded-xl flex items-center justify-center',
            path.isActive ? 'bg-[#B8B4F5]/20' : 'bg-white/[0.06]'
          )}>
            {path.isLocked ? (
              <Lock className="w-5 h-5 text-[#A7A7AD]" />
            ) : (
              <Target className={cn(
                'w-5 h-5',
                path.isActive ? 'text-[#B8B4F5]' : 'text-[#A7A7AD]'
              )} />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-[#F4F4F5] group-hover:text-[#B8B4F5] transition-colors">
              {path.title}
            </h3>
            <p className="text-xs text-[#A7A7AD]">{categoryLabels[path.category]}</p>
          </div>
        </div>
        
        {!path.isLocked && (
          <ChevronRight className="w-5 h-5 text-[#A7A7AD] group-hover:text-[#B8B4F5] group-hover:translate-x-1 transition-all" />
        )}
      </div>
      
      <p className="text-sm text-[#A7A7AD] mb-4 line-clamp-2">
        {path.description}
      </p>
      
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#A7A7AD]">Progress</span>
          <span className="text-[#F4F4F5] font-medium">{path.progress}%</span>
        </div>
        <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#B8B4F5] to-[#B8B4F5]/70 rounded-full transition-all duration-500"
            style={{ width: `${path.progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#A7A7AD]">
            {completedMilestones}/{totalMilestones} milestones
          </span>
          <span className={cn(
            'px-2 py-0.5 rounded-full text-xs font-medium',
            difficultyColors[path.difficultyTier]
          )}>
            {difficultyLabels[path.difficultyTier]}
          </span>
        </div>
      </div>
    </div>
  );
}
