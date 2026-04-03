import { useAscendStore } from '@/store';
import { useIsMobile } from '@/hooks/use-mobile';
import { Bell, Search, Settings, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NavLink } from 'react-router-dom';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { sidebarOpen, user } = useAscendStore();
  const isMobile = useIsMobile();
  
  return (
    <header
      className={cn(
        'fixed top-0 right-0 h-16 bg-[#0B0B0D]/80 backdrop-blur-xl border-b border-white/[0.06] z-40 transition-all duration-300',
        isMobile ? 'left-0' : sidebarOpen ? 'left-64' : 'left-16'
      )}
    >
      <div className="h-full px-4 md:px-6 flex items-center justify-between">
        {/* Left: Title */}
        <div className="min-w-0">
          <h1 className="text-base md:text-xl font-bold text-[#F4F4F5] truncate">{title}</h1>
          {subtitle && (
            <p className="text-[11px] md:text-sm text-[#A7A7AD] truncate">{subtitle}</p>
          )}
        </div>
        
        {/* Right: Actions */}
        <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
          {/* Power Score */}
          <div className="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1.5 rounded-lg bg-[#B8B4F5]/10 border border-[#B8B4F5]/20">
            <Zap className="w-4 h-4 text-[#B8B4F5]" />
            <span className="text-sm font-semibold text-[#B8B4F5]">
              {user?.identity.totalPowerScore || 0}
            </span>
          </div>
          
          {/* Search - hide on small mobile */}
          <button className="hidden sm:flex p-2 rounded-lg text-[#A7A7AD] hover:text-[#F4F4F5] hover:bg-white/[0.04] transition-colors">
            <Search className="w-5 h-5" />
          </button>

          {/* Settings - mobile only */}
          {isMobile && (
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                cn('p-2 rounded-lg transition-colors', isActive ? 'text-[#B8B4F5]' : 'text-[#A7A7AD] hover:text-[#F4F4F5] hover:bg-white/[0.04]')
              }
            >
              <Settings className="w-5 h-5" />
            </NavLink>
          )}
          
          {/* Notifications */}
          <button className="p-2 rounded-lg text-[#A7A7AD] hover:text-[#F4F4F5] hover:bg-white/[0.04] transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B8B4F5] rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
}
