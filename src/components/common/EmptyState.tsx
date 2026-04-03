import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center py-16 px-6 text-center',
      className
    )}>
      <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-[#A7A7AD]" />
      </div>
      <h3 className="text-lg font-semibold text-[#F4F4F5] mb-2">{title}</h3>
      <p className="text-sm text-[#A7A7AD] max-w-sm mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
