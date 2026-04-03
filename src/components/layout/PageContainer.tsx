import { cn } from '@/lib/utils';
import { useAscendStore } from '@/store';
import { useIsMobile } from '@/hooks/use-mobile';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PageContainer({ children, className }: PageContainerProps) {
  const { sidebarOpen } = useAscendStore();
  const isMobile = useIsMobile();
  
  return (
    <main
      className={cn(
        'min-h-screen pt-16 pb-8 transition-all duration-300',
        isMobile ? 'ml-0 px-4 pb-20' : sidebarOpen ? 'ml-64 px-6' : 'ml-16 px-6',
        className
      )}
    >
      {children}
    </main>
  );
}
