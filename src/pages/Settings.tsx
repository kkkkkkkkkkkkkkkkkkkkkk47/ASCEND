import { useAscendStore } from '../store';
import { Header, PageContainer } from '../components/layout';
import { Button } from '../components/common';
import { 
  Bell, 
  Palette, 
  Shield, 
  Download, 
  Trash2,
  Moon,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

export function Settings() {
  const { user, updateUser } = useAscendStore();
  
  if (!user) return null;
  
  return (
    <>
      <Header title="Settings" subtitle="Customize your experience" />
      
      <PageContainer>
        {/* Profile Section */}
        <div className="glass-panel p-6 mb-6">
          <h2 className="text-xl font-bold text-[#F4F4F5] mb-4">Profile</h2>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B8B4F5]/30 to-[#B8B4F5]/10 flex items-center justify-center border border-[#B8B4F5]/30">
              <span className="text-2xl font-bold text-[#B8B4F5]">
                {user.name[0]}
              </span>
            </div>
            <div>
              <p className="font-semibold text-[#F4F4F5]">{user.name}</p>
              <p className="text-sm text-[#A7A7AD]">{user.email}</p>
            </div>
            <Button variant="secondary" size="sm" className="ml-auto">
              Edit
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#A7A7AD] mb-2">Display Name</label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => updateUser({ name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[#F4F4F5] focus:outline-none focus:border-[#B8B4F5]/50"
              />
            </div>
            <div>
              <label className="block text-sm text-[#A7A7AD] mb-2">Email</label>
              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[#A7A7AD] cursor-not-allowed"
              />
            </div>
          </div>
        </div>
        
        {/* Preferences */}
        <div className="glass-panel p-6 mb-6">
          <h2 className="text-xl font-bold text-[#F4F4F5] mb-4">Preferences</h2>
          
          <div className="space-y-4">
            {/* Theme */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-white/[0.04]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B8B4F5]/15 flex items-center justify-center">
                  <Palette className="w-5 h-5 text-[#B8B4F5]" />
                </div>
                <div>
                  <p className="font-medium text-[#F4F4F5]">Theme</p>
                  <p className="text-sm text-[#A7A7AD]">Dark mode only</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-[#B8B4F5]" />
              </div>
            </div>
            
            {/* Notifications */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-white/[0.04]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B8B4F5]/15 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#B8B4F5]" />
                </div>
                <div>
                  <p className="font-medium text-[#F4F4F5]">Notifications</p>
                  <p className="text-sm text-[#A7A7AD]">Daily reminders and updates</p>
                </div>
              </div>
              <button
                onClick={() => updateUser({
                  preferences: { ...user.preferences, notifications: !user.preferences.notifications }
                })}
                className={cn(
                  'w-12 h-6 rounded-full transition-colors relative',
                  user.preferences.notifications ? 'bg-[#B8B4F5]' : 'bg-white/[0.1]'
                )}
              >
                <div
                  className={cn(
                    'w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all',
                    user.preferences.notifications ? 'left-6' : 'left-0.5'
                  )}
                />
              </button>
            </div>
            
            {/* Terminology */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-white/[0.04]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B8B4F5]/15 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#B8B4F5]" />
                </div>
                <div>
                  <p className="font-medium text-[#F4F4F5]">Terminology Style</p>
                  <p className="text-sm text-[#A7A7AD]">Nietzschean or Standard</p>
                </div>
              </div>
              <select
                value={user.preferences.terminologyStyle}
                onChange={(e) => updateUser({
                  preferences: { ...user.preferences, terminologyStyle: e.target.value as 'nietzschean' | 'standard' }
                })}
                className="px-3 py-2 rounded-lg bg-white/[0.06] text-[#F4F4F5] text-sm border border-white/[0.06] focus:outline-none focus:border-[#B8B4F5]/50"
              >
                <option value="nietzschean">Nietzschean</option>
                <option value="standard">Standard</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Data */}
        <div className="glass-panel p-6 mb-6">
          <h2 className="text-xl font-bold text-[#F4F4F5] mb-4">Data</h2>
          
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                  <Download className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="font-medium text-[#F4F4F5]">Export Data</p>
                  <p className="text-sm text-[#A7A7AD]">Download your data as JSON</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#A7A7AD]" />
            </button>
            
            <button className="w-full flex items-center justify-between p-4 rounded-lg bg-white/[0.04] hover:bg-red-500/10 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center group-hover:bg-red-500/25">
                  <Trash2 className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <p className="font-medium text-[#F4F4F5]">Delete Account</p>
                  <p className="text-sm text-[#A7A7AD]">Permanently remove all data</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#A7A7AD]" />
            </button>
          </div>
        </div>
        
        {/* About */}
        <div className="text-center py-8">
          <p className="text-[#A7A7AD] text-sm">ASCEND v1.0</p>
          <p className="text-[#A7A7AD] text-xs mt-1">Forge the self. One day at a time.</p>
        </div>
      </PageContainer>
    </>
  );
}
