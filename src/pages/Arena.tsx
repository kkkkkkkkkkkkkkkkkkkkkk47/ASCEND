import { useAscendStore } from '../store';
import { Header, PageContainer } from '../components/layout';
import {
  PowerScoreCard,
  StreakCard,
  BattleCard,
  QuoteCard,
  ResistanceCard,
} from '../components/cards';
import { SectionHeader } from '../components/common';
import { Plus, Zap, Target, BookOpen } from 'lucide-react';

export function Arena() {
  const {
    user,
    battles,
    disciplines,
    completeBattle,
    uncompleteBattle,
    dailyQuote,
  } = useAscendStore();
  
  const completedBattles = battles.filter(b => b.completed).length;
  const totalBattles = battles.length;
  
  const activeDisciplines = disciplines.filter(d => d.isActive);
  
  return (
    <>
      <Header
        title="Arena"
        subtitle={`Day ${user?.dayStreak} of Ascension · ${user?.identity.ascensionLevel === 1 ? 'Initiate' : user?.identity.ascensionLevel === 2 ? 'Adept' : user?.identity.ascensionLevel === 3 ? 'Master' : 'Legend'}`}
      />
      
      <PageContainer>
        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <PowerScoreCard
            score={user?.identity.totalPowerScore || 0}
            change={4}
          />
          
          <StreakCard
            currentStreak={user?.dayStreak || 0}
            longestStreak={31}
          />
          
          <div className="glass-panel p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#B8B4F5]/15 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#B8B4F5]" />
              </div>
              <span className="label-mono">Today&apos;s Progress</span>
            </div>
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold text-[#F4F4F5]">
                {completedBattles}/{totalBattles}
              </span>
              <span className="text-sm text-[#A7A7AD]">battles</span>
            </div>
            
            <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#B8B4F5] to-[#B8B4F5]/70 rounded-full transition-all duration-500"
                style={{ width: `${totalBattles > 0 ? (completedBattles / totalBattles) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Battles */}
          <div className="lg:col-span-2 space-y-6">
            <SectionHeader
              title="Today's Battles"
              subtitle={`${completedBattles} of ${totalBattles} completed`}
              action={
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B8B4F5]/15 text-[#B8B4F5] hover:bg-[#B8B4F5]/25 transition-colors text-sm font-medium">
                  <Plus className="w-4 h-4" />
                  Add Battle
                </button>
              }
            />
            
            <div className="space-y-3">
              {battles.map((battle) => (
                <BattleCard
                  key={battle.id}
                  battle={battle}
                  onComplete={() => completeBattle(battle.id)}
                  onUncomplete={() => uncompleteBattle(battle.id)}
                />
              ))}
            </div>
            
            {/* Resistance Card */}
            <ResistanceCard
              pattern="You avoided deep work yesterday."
              suggestion="Today, start within 5 minutes of waking. Do not negotiate with the resistance."
            />
          </div>
          
          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="glass-panel p-5">
              <h3 className="font-semibold text-[#F4F4F5] mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] transition-colors text-left">
                  <Zap className="w-5 h-5 text-[#B8B4F5]" />
                  <span className="text-sm text-[#F4F4F5]">Log Action</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] transition-colors text-left">
                  <BookOpen className="w-5 h-5 text-[#B8B4F5]" />
                  <span className="text-sm text-[#F4F4F5]">Reflect</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] transition-colors text-left">
                  <Target className="w-5 h-5 text-[#B8B4F5]" />
                  <span className="text-sm text-[#F4F4F5]">Start Deep Work</span>
                </button>
              </div>
            </div>
            
            {/* Quote */}
            <QuoteCard
              text={dailyQuote.text}
              author={dailyQuote.author}
            />
            
            {/* Active Paths Mini */}
            <div className="glass-panel p-5">
              <h3 className="font-semibold text-[#F4F4F5] mb-4">Active Paths</h3>
              <div className="space-y-3">
                {activeDisciplines.length > 0 && (
                  <div className="text-sm text-[#A7A7AD]">
                    {activeDisciplines.length} disciplines active
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
