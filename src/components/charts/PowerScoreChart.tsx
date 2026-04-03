import { useMemo } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import type { DayData } from '@/types';

interface PowerScoreChartProps {
  data: DayData[];
  showArea?: boolean;
}

export function PowerScoreChart({ data, showArea = true }: PowerScoreChartProps) {
  const chartData = useMemo(() => {
    return data.map(d => ({
      date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: d.powerScore,
      disciplines: (d.disciplinesCompleted / d.totalDisciplines) * 100,
      battles: (d.battlesCompleted / d.totalBattles) * 100,
    }));
  }, [data]);
  
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#B8B4F5" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#B8B4F5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="#A7A7AD"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis
            stroke="#A7A7AD"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
            dx={-10}
          />
          <Tooltip
            contentStyle={{
              background: '#111114',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '8px',
              padding: '12px',
            }}
            labelStyle={{ color: '#F4F4F5', fontSize: '12px', marginBottom: '8px' }}
            itemStyle={{ color: '#B8B4F5', fontSize: '12px' }}
          />
          {showArea && (
            <Area
              type="monotone"
              dataKey="score"
              stroke="#B8B4F5"
              strokeWidth={2}
              fill="url(#scoreGradient)"
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
