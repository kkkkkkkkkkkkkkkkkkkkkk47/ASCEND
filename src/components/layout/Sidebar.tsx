import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Target, 
  Dumbbell, 
  BookOpen, 
  BarChart3, 
  User,
  Settings,
  Flame,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAscendStore } from '@/store';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'arena', label: 'Arena', icon: LayoutDashboard, path: '/' },
  { id: 'paths', label: 'Paths', icon: Target, path: '/paths' },
  { id: 'disciplines', label: 'Disciplines', icon: Dumbbell, path: '/disciplines' },
  { id: 'reflection', label: 'Reflect', icon: BookOpen, path: '/reflection' },
  { id: 'evolution', label: 'Evolution', icon: BarChart3, path: '/evolution' },
  { id: 'overman', label: 'Overman', icon: User, path: '/overman' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

// Mobile: bottom tab bar (first 5 items + more)
const mobileTabItems = navItems.slice(0, 5);

function BottomTabBar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#111114]/95 backdrop-blur-xl border-t border-white/[0.06] safe-area-bottom">
      <div className="flex items-center justify-around h-14">
        {mobileTabItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }: { isActive: boolean }) =>
              cn(
                'flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors',
                isActive ? 'text-[#B8B4F5]' : 'text-[#A7A7AD]'
              )
            }
          >
            {({ isActive }: { isActive: boolean }) => (
              <>
                <item.icon className={cn('w-5 h-5', isActive && 'drop-shadow-[0_0_6px_rgba(184,180,245,0.5)]')} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

function DesktopSidebar() {
  const { sidebarOpen, setSidebarOpen, user } = useAscendStore();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-[#111114] border-r border-white/[0.06] transition-all duration-300 z-50',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-white/[0.06]">
        {sidebarOpen ? (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#B8B4F5] flex items-center justify-center">
              <Flame className="w-5 h-5 text-[#0B0B0D]" />
            </div>
            <span className="font-bold text-lg tracking-tight text-[#F4F4F5]">ASCEND</span>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-[#B8B4F5] flex items-center justify-center mx-auto">
            <Flame className="w-5 h-5 text-[#0B0B0D]" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1">
        {navItems.filter(i => i.id !== 'settings').map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={(props: { isActive: boolean }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                props.isActive
                  ? 'bg-[#B8B4F5]/15 text-[#B8B4F5]'
                  : 'text-[#A7A7AD] hover:text-[#F4F4F5] hover:bg-white/[0.04]'
              )
            }
          >
            <item.icon className={cn('w-5 h-5 flex-shrink-0', !sidebarOpen && 'mx-auto')} />
            {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-white/[0.06]">
        <NavLink
          to="/settings"
          className={(props: { isActive: boolean }) =>
            cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
              props.isActive
                ? 'bg-[#B8B4F5]/15 text-[#B8B4F5]'
                : 'text-[#A7A7AD] hover:text-[#F4F4F5] hover:bg-white/[0.04]'
            )
          }
        >
          <Settings className={cn('w-5 h-5 flex-shrink-0', !sidebarOpen && 'mx-auto')} />
          {sidebarOpen && <span className="text-sm font-medium">Settings</span>}
        </NavLink>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="mt-2 w-full flex items-center justify-center py-2 text-[#A7A7AD] hover:text-[#F4F4F5] transition-colors"
        >
          {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>

        {sidebarOpen && user && (
          <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#B8B4F5]/20 flex items-center justify-center">
              <span className="text-sm font-medium text-[#B8B4F5]">{user.name[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#F4F4F5] truncate">{user.name}</p>
              <p className="text-xs text-[#A7A7AD] truncate">Day {user.dayStreak}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export function Sidebar() {
  const isMobile = useIsMobile();
  return isMobile ? <BottomTabBar /> : <DesktopSidebar />;
}
