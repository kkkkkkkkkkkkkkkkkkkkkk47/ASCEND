import { useAscendStore } from '../store';
import { Header, PageContainer } from '../components/layout';
import { ProgressRing, TraitRadarChart } from '../components/charts';
import { SectionHeader, Button } from '../components/common';
import { Edit2, Quote, Target, TrendingUp, Shield } from 'lucide-react';
import { archetypes } from '../data/mockData';

export function Overman() {
  const { user, traits, paths } = useAscendStore();
  
  if (!user) return null;
  
  const archetype = archetypes.find(a => a.id === user.identity.archetypeId);
  const activePaths = paths.filter(p => p.isActive);
  const completedMilestones = paths.reduce(
    (acc, p) => acc + p.milestones.filter(m => m.completed).length,
    0
  );
  
  return (
    <>
      <Header
        title="The Overman"
        subtitle="Your identity, traits, and evolution"
      />
      
      <PageContainer>
        {/* Hero Section */}
        <div className="glass-panel p-8 mb-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#B8B4F5]/10 rounded-full blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#B8B4F5]/30 to-[#B8B4F5]/10 flex items-center justify-center border border-[#B8B4F5]/30">
              <span className="text-4xl font-bold text-[#B8B4F5]">
                {user.name[0]}
              </span>
            </div>
            
            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="label-mono text-[#B8B4F5]">{archetype?.name}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#B8B4F5]/15 text-xs font-medium text-[#B8B4F5]">
                  Level {user.identity.ascensionLevel}
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#F4F4F5] mb-2">
                {user.name}
              </h2>
              <p className="text-[#A7A7AD] italic max-w-lg">
                &ldquo;{user.identity.customMotto || archetype?.motto}&rdquo;
              </p>
            </div>
            
            {/* Level Ring */}
            <div className="hidden md:block">
              <ProgressRing
                progress={(user.identity.ascensionLevel / 5) * 100}
                size={100}
                strokeWidth={6}
              >
                <div className="text-center">
                  <span className="text-2xl font-bold text-[#F4F4F5]">
                    {user.identity.ascensionLevel}
                  </span>
                  <p className="text-xs text-[#A7A7AD]">Level</p>
                </div>
              </ProgressRing>
            </div>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-[#B8B4F5]/15 flex items-center justify-center mx-auto mb-2">
              <Target className="w-5 h-5 text-[#B8B4F5]" />
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">{activePaths.length}</p>
            <p className="text-xs text-[#A7A7AD]">Active Paths</p>
          </div>
          
          <div className="glass-card p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">{completedMilestones}</p>
            <p className="text-xs text-[#A7A7AD]">Milestones</p>
          </div>
          
          <div className="glass-card p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center mx-auto mb-2">
              <Shield className="w-5 h-5 text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">{user.dayStreak}</p>
            <p className="text-xs text-[#A7A7AD]">Day Streak</p>
          </div>
          
          <div className="glass-card p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center mx-auto mb-2">
              <Quote className="w-5 h-5 text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">{traits.length}</p>
            <p className="text-xs text-[#A7A7AD]">Traits</p>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Traits Section */}
          <div>
            <SectionHeader
              title="Dominant Traits"
              subtitle="Your core strengths and their development"
              action={
                <Button variant="ghost" size="sm" leftIcon={<Edit2 className="w-4 h-4" />}>
                  Edit
                </Button>
              }
            />
            
            <div className="glass-panel p-6">
              <TraitRadarChart traits={traits} />
              
              <div className="mt-6 space-y-3">
                {traits.slice(0, 4).map(trait => (
                  <div key={trait.id} className="flex items-center gap-4">
                    <span className="text-sm text-[#A7A7AD] w-24">{trait.name}</span>
                    <div className="flex-1 h-2 bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#B8B4F5] to-[#B8B4F5]/70 rounded-full"
                        style={{ width: `${(trait.level / trait.maxLevel) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-[#F4F4F5] w-12 text-right">
                      {trait.level}/{trait.maxLevel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Values & Manifesto */}
          <div>
            <SectionHeader
              title="Chosen Values"
              subtitle="The principles that guide your ascent"
            />
            
            <div className="glass-panel p-6 mb-6">
              <div className="flex flex-wrap gap-2">
                {user.identity.values.map((value, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full bg-[#B8B4F5]/15 text-[#B8B4F5] text-sm font-medium"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
            
            <SectionHeader
              title="Personal Manifesto"
              subtitle="Your declaration of intent"
            />
            
            <div className="glass-panel p-6">
              <p className="text-[#F4F4F5] leading-relaxed whitespace-pre-wrap">
                {user.identity.manifesto}
              </p>
            </div>
            
            {user.identity.currentTrial && (
              <div className="glass-card p-5 mt-6 border-l-4 border-l-[#B8B4F5]">
                <span className="label-mono text-[#B8B4F5] mb-2 block">Current Trial</span>
                <p className="text-[#F4F4F5] font-medium">{user.identity.currentTrial}</p>
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
