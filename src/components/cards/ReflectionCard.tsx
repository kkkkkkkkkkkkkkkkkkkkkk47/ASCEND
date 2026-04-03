import { Calendar, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ReflectionEntry } from '@/types';

interface ReflectionCardProps {
  entry: ReflectionEntry;
  onClick?: () => void;
  className?: string;
}

const categoryLabels: Record<string, string> = {
  'self-overcoming': 'Self-Overcoming',
  'weakness': 'Weakness',
  'discipline': 'Discipline',
  'clarity': 'Clarity',
  'purpose': 'Purpose',
  'power': 'Power',
  'failure-analysis': 'Failure Analysis',
  'victory-log': 'Victory Log',
};

const categoryColors: Record<string, string> = {
  'self-overcoming': 'text-emerald-400 bg-emerald-500/15',
  'weakness': 'text-red-400 bg-red-500/15',
  'discipline': 'text-amber-400 bg-amber-500/15',
  'clarity': 'text-blue-400 bg-blue-500/15',
  'purpose': 'text-purple-400 bg-purple-500/15',
  'power': 'text-orange-400 bg-orange-500/15',
  'failure-analysis': 'text-rose-400 bg-rose-500/15',
  'victory-log': 'text-emerald-400 bg-emerald-500/15',
};

export function ReflectionCard({ entry, onClick, className }: ReflectionCardProps) {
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
        <div className="flex items-center gap-2">
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            categoryColors[entry.promptCategory]
          )}>
            {categoryLabels[entry.promptCategory]}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-[#A7A7AD]">
          <Calendar className="w-3.5 h-3.5" />
          <span>{entry.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        </div>
      </div>
      
      <h3 className="font-medium text-[#F4F4F5] mb-2 group-hover:text-[#B8B4F5] transition-colors">
        {entry.title}
      </h3>
      
      <p className="text-sm text-[#A7A7AD] line-clamp-3 mb-4">
        {entry.content}
      </p>
      
      {entry.tags.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          {entry.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.06] text-xs text-[#A7A7AD]"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
          {entry.tags.length > 3 && (
            <span className="text-xs text-[#A7A7AD]">
              +{entry.tags.length - 3}
            </span>
          )}
        </div>
      )}
      
      {(entry.emotionalClarity || entry.disciplineRating) && (
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-4">
          {entry.emotionalClarity && (
            <div className="text-xs">
              <span className="text-[#A7A7AD]">Clarity: </span>
              <span className="text-[#F4F4F5] font-medium">{entry.emotionalClarity}/10</span>
            </div>
          )}
          {entry.disciplineRating && (
            <div className="text-xs">
              <span className="text-[#A7A7AD]">Discipline: </span>
              <span className="text-[#F4F4F5] font-medium">{entry.disciplineRating}/10</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
