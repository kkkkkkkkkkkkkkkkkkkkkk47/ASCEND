import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuoteCardProps {
  text: string;
  author: string;
  className?: string;
}

export function QuoteCard({ text, author, className }: QuoteCardProps) {
  return (
    <div className={cn('glass-panel p-6 relative overflow-hidden', className)}>
      {/* Quote Icon Background */}
      <Quote className="absolute top-4 right-4 w-16 h-16 text-[#B8B4F5]/5" />
      
      <div className="relative">
        <blockquote className="text-lg text-[#F4F4F5] italic leading-relaxed mb-4">
          "{text}"
        </blockquote>
        <cite className="text-sm text-[#A7A7AD] not-italic">
          — {author}
        </cite>
      </div>
    </div>
  );
}
