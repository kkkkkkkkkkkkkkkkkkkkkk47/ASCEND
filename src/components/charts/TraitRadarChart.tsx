import { useMemo } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import type { Trait } from '@/types';

interface TraitRadarChartProps {
  traits: Trait[];
}

export function TraitRadarChart({ traits }: TraitRadarChartProps) {
  const data = useMemo(() => {
    return traits.map(t => ({
      trait: t.name,
      level: t.level,
      fullMark: t.maxLevel,
    }));
  }, [traits]);
  
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis
            dataKey="trait"
            tick={{ fill: '#A7A7AD', fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            tick={{ fill: '#A7A7AD', fontSize: 10 }}
            tickCount={6}
          />
          <Radar
            name="Current Level"
            dataKey="level"
            stroke="#B8B4F5"
            strokeWidth={2}
            fill="#B8B4F5"
            fillOpacity={0.25}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
