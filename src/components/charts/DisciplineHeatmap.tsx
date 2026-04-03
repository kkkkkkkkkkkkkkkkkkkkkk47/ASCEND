import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import type { Discipline } from '@/types';

interface DisciplineHeatmapProps {
  disciplines: Discipline[];
  days?: number;
}

export function DisciplineHeatmap({ disciplines, days = 30 }: DisciplineHeatmapProps) {
  const heatmapData = useMemo(() => {
    const data: { date: string; day: string; completed: number; total: number }[] = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      let completed = 0;
      disciplines.forEach(d => {
        const log = d.logs.find(l => l.date === dateStr);
        if (log?.completed) completed++;
      });
      
      data.push({
        date: dateStr,
        day: date.toLocaleDateString('en-US', { weekday: 'narrow' }),
        completed,
        total: disciplines.length,
      });
    }
    
    return data;
  }, [disciplines, days]);
  
  const getIntensity = (completed: number, total: number) => {
    if (total === 0) return 0;
    const ratio = completed / total;
    if (ratio === 0) return 0;
    if (ratio < 0.3) return 1;
    if (ratio < 0.6) return 2;
    if (ratio < 0.9) return 3;
    return 4;
  };
  
  const intensityColors = [
    'bg-white/[0.04]',
    'bg-[#B8B4F5]/20',
    'bg-[#B8B4F5]/35',
    'bg-[#B8B4F5]/55',
    'bg-[#B8B4F5]/75',
  ];
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-[#A7A7AD]">
        <span>Last {days} days</span>
        <div className="flex items-center gap-2">
          <span>Less</span>
          <div className="flex gap-1">
            {intensityColors.map((color, i) => (
              <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
      
      <div className="grid grid-cols-10 gap-1">
        {heatmapData.map((day, i) => {
          const intensity = getIntensity(day.completed, day.total);
          return (
            <div
              key={i}
              className={cn(
                'aspect-square rounded-sm flex items-center justify-center text-xs font-medium transition-colors',
                intensityColors[intensity],
                intensity > 2 ? 'text-[#0B0B0D]' : 'text-[#A7A7AD]'
              )}
              title={`${day.date}: ${day.completed}/${day.total} disciplines`}
            >
              {day.day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
