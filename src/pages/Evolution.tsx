import { useAscendStore } from '../store';
import { Header, PageContainer } from '../components/layout';
import { PowerScoreChart, DisciplineHeatmap, TraitRadarChart } from '../components/charts';
import { TrendingUp, AlertTriangle, Target, Calendar, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export function Evolution() {
  const { analytics, disciplines, traits, user } = useAscendStore();
  
  if (!analytics) return null;
  
  return (
    <>
      <Header
        title="Evolution Log"
        subtitle="Track your transformation and growth patterns"
      />
      
      <PageContainer>
        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-[#B8B4F5]" />
              <span className="text-xs text-[#A7A7AD]">Power Score</span>
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">{analytics.powerScore}</p>
            <div className={cn(
              'flex items-center gap-1 text-xs mt-1',
              analytics.powerScoreChange >= 0 ? 'text-emerald-400' : 'text-red-400'
            )}>
              {analytics.powerScoreChange >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingUp className="w-3 h-3 rotate-180" />
              )}
              <span>{analytics.powerScoreChange >= 0 ? '+' : ''}{analytics.powerScoreChange} this week</span>
            </div>
          </div>
          
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-[#B8B4F5]" />
              <span className="text-xs text-[#A7A7AD]">Consistency</span>
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">{analytics.disciplineConsistency}%</p>
            <p className="text-xs text-[#A7A7AD] mt-1">Discipline completion</p>
          </div>
          
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-[#B8B4F5]" />
              <span className="text-xs text-[#A7A7AD]">Reflection</span>
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">{analytics.reflectionFrequency}%</p>
            <p className="text-xs text-[#A7A7AD] mt-1">Journal frequency</p>
          </div>
          
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-[#B8B4F5]" />
              <span className="text-xs text-[#A7A7AD]">Battles</span>
            </div>
            <p className="text-2xl font-bold text-[#F4F4F5]">
              {analytics.completedBattles}/{analytics.totalBattles}
            </p>
            <p className="text-xs text-[#A7A7AD] mt-1">Completed this month</p>
          </div>
        </div>
        
        {/* Main Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Power Score Trend */}
          <div className="glass-panel p-6">
            <h3 className="font-semibold text-[#F4F4F5] mb-2">Power Score Trend</h3>
            <p className="text-sm text-[#A7A7AD] mb-4">Your evolution over the last 30 days</p>
            <PowerScoreChart data={analytics.weeklyData} />
          </div>
          
          {/* Trait Distribution */}
          <div className="glass-panel p-6">
            <h3 className="font-semibold text-[#F4F4F5] mb-2">Trait Distribution</h3>
            <p className="text-sm text-[#A7A7AD] mb-4">Your current strength profile</p>
            <TraitRadarChart traits={traits} />
          </div>
        </div>
        
        {/* Heatmap */}
        <div className="glass-panel p-6 mb-8">
          <h3 className="font-semibold text-[#F4F4F5] mb-2">Discipline Matrix</h3>
          <p className="text-sm text-[#A7A7AD] mb-4">Consistency heatmap across all disciplines</p>
          <DisciplineHeatmap disciplines={disciplines} days={30} />
        </div>
        
        {/* Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dominant Strength */}
          <div className="glass-card p-5 border-l-4 border-l-emerald-500">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span className="label-mono text-emerald-400">Dominant Strength</span>
            </div>
            <p className="text-lg font-medium text-[#F4F4F5]">{analytics.dominantStrength}</p>
            <p className="text-sm text-[#A7A7AD] mt-1">
              Your highest performing area. Leverage this strength in other domains.
            </p>
          </div>
          
          {/* Weakest Pattern */}
          <div className="glass-card p-5 border-l-4 border-l-amber-500">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span className="label-mono text-amber-400">Attention Needed</span>
            </div>
            <p className="text-lg font-medium text-[#F4F4F5]">{analytics.weakestPattern}</p>
            <p className="text-sm text-[#A7A7AD] mt-1">
              Focus here to unlock the next level of your evolution.
            </p>
          </div>
        </div>
        
        {/* Trait Growth */}
        <div className="glass-panel p-6 mt-8">
          <h3 className="font-semibold text-[#F4F4F5] mb-2">Trait Growth</h3>
          <p className="text-sm text-[#A7A7AD] mb-4">How your core attributes have developed</p>
          
          <div className="space-y-4">
            {analytics.traitGrowth.map(trait => (
              <div key={trait.traitId} className="flex items-center gap-4">
                <span className="text-sm text-[#A7A7AD] w-28">{trait.traitName}</span>
                <div className="flex-1 h-3 bg-white/[0.06] rounded-full overflow-hidden relative">
                  {/* Start marker */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#A7A7AD]"
                    style={{ left: `${(trait.startLevel / 10) * 100}%` }}
                  />
                  {/* Growth bar */}
                  <div
                    className="h-full bg-gradient-to-r from-[#B8B4F5]/50 to-[#B8B4F5] rounded-full"
                    style={{
                      marginLeft: `${(trait.startLevel / 10) * 100}%`,
                      width: `${((trait.currentLevel - trait.startLevel) / 10) * 100}%`,
                    }}
                  />
                  {/* Current marker */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#B8B4F5]"
                    style={{ left: `${(trait.currentLevel / 10) * 100}%` }}
                  />
                </div>
                <div className="flex items-center gap-2 w-32">
                  <span className="text-sm text-[#A7A7AD]">{trait.startLevel}</span>
                  <span className="text-[#A7A7AD]">→</span>
                  <span className="text-sm font-medium text-[#F4F4F5]">{trait.currentLevel}</span>
                  <span className="text-xs text-emerald-400">+{trait.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Best Day */}
        <div className="glass-panel p-6 mt-8">
          <h3 className="font-semibold text-[#F4F4F5] mb-2">Performance Insights</h3>
          <p className="text-sm text-[#A7A7AD] mb-4">Patterns in your discipline</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-[#A7A7AD] mb-2">Best Performing Day</p>
              <p className="text-xl font-bold text-[#F4F4F5]">{analytics.bestDay}</p>
              <p className="text-sm text-[#A7A7AD] mt-1">Schedule important work here</p>
            </div>
            
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-[#A7A7AD] mb-2">Current Streak</p>
              <p className="text-xl font-bold text-[#F4F4F5]">{user?.dayStreak} days</p>
              <p className="text-sm text-[#A7A7AD] mt-1">Keep the momentum</p>
            </div>
            
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-[#A7A7AD] mb-2">Monthly Progress</p>
              <p className="text-xl font-bold text-emerald-400">+12%</p>
              <p className="text-sm text-[#A7A7AD] mt-1">Power score improvement</p>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
