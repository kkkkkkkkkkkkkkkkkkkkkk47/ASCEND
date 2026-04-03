import { useState } from 'react';
import { useAscendStore } from '../store';
import { Header, PageContainer } from '../components/layout';
import { DisciplineCard } from '../components/cards';
import { DisciplineHeatmap } from '../components/charts';
import { Modal, Button, EmptyState } from '../components/common';
import { Plus, Calendar, TrendingUp, Flame, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Discipline } from '../types';

const categoryFilters = [
  { id: 'all', label: 'All' },
  { id: 'morning', label: 'Morning' },
  { id: 'deepwork', label: 'Deep Work' },
  { id: 'body', label: 'Body' },
  { id: 'mind', label: 'Mind' },
  { id: 'evening', label: 'Evening' },
];

export function Disciplines() {
  const { disciplines, completeDiscipline } = useAscendStore();
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | null>(null);
  const [filter, setFilter] = useState('all');
  
  const filteredDisciplines = disciplines.filter(d => 
    filter === 'all' || d.category === filter
  );
  
  const activeDisciplines = disciplines.filter(d => d.isActive);
  const avgCompletion = Math.round(
    activeDisciplines.reduce((acc, d) => acc + d.completionRate, 0) / activeDisciplines.length
  ) || 0;
  
  return (
    <>
      <Header
        title="Disciplines"
        subtitle={`${activeDisciplines.length} active · ${avgCompletion}% average completion`}
      />
      
      <PageContainer>
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">{activeDisciplines.length}</p>
            <p className="text-xs text-[#A7A7AD]">Active Disciplines</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">
              {Math.max(...activeDisciplines.map(d => d.currentStreak), 0)}
            </p>
            <p className="text-xs text-[#A7A7AD]">Best Streak</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">{avgCompletion}%</p>
            <p className="text-xs text-[#A7A7AD]">Avg. Completion</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">
              {activeDisciplines.reduce((acc, d) => acc + d.logs.filter(l => l.completed).length, 0)}
            </p>
            <p className="text-xs text-[#A7A7AD]">Total Completions</p>
          </div>
        </div>
        
        {/* Heatmap */}
        <div className="glass-panel p-6 mb-8">
          <h3 className="font-semibold text-[#F4F4F5] mb-2">Discipline Heatmap</h3>
          <p className="text-sm text-[#A7A7AD] mb-4">Your consistency over the last 30 days</p>
          <DisciplineHeatmap disciplines={disciplines} days={30} />
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categoryFilters.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                filter === cat.id
                  ? 'bg-[#B8B4F5] text-[#0B0B0D]'
                  : 'bg-white/[0.04] text-[#A7A7AD] hover:text-[#F4F4F5] hover:bg-white/[0.08]'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
        
        {/* Disciplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDisciplines.map(discipline => (
            <DisciplineCard
              key={discipline.id}
              discipline={discipline}
              onComplete={() => completeDiscipline(discipline.id)}
              onClick={() => setSelectedDiscipline(discipline)}
            />
          ))}
        </div>
        
        {filteredDisciplines.length === 0 && (
          <EmptyState
            icon={Calendar}
            title="No disciplines found"
            description="Create your first discipline to start building consistency."
            action={
              <Button leftIcon={<Plus className="w-4 h-4" />}>
                Add Discipline
              </Button>
            }
          />
        )}
        
        {/* Add Discipline Button */}
        <div className="mt-8 flex justify-center">
          <Button leftIcon={<Plus className="w-4 h-4" />}>
            Create New Discipline
          </Button>
        </div>
      </PageContainer>
      
      {/* Discipline Detail Modal */}
      <Modal
        isOpen={!!selectedDiscipline}
        onClose={() => setSelectedDiscipline(null)}
        title={selectedDiscipline?.title}
        size="md"
      >
        {selectedDiscipline && (
          <div className="space-y-6">
            <p className="text-[#A7A7AD]">{selectedDiscipline.description}</p>
            
            <div className="glass-card p-4">
              <p className="text-xs text-[#A7A7AD] mb-1">Purpose</p>
              <p className="text-[#F4F4F5]">{selectedDiscipline.purpose}</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="glass-card p-4 text-center">
                <Flame className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-[#F4F4F5]">{selectedDiscipline.currentStreak}</p>
                <p className="text-xs text-[#A7A7AD]">Current Streak</p>
              </div>
              <div className="glass-card p-4 text-center">
                <TrendingUp className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-[#F4F4F5]">{selectedDiscipline.completionRate}%</p>
                <p className="text-xs text-[#A7A7AD]">Completion Rate</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Calendar className="w-5 h-5 text-[#B8B4F5] mx-auto mb-2" />
                <p className="text-xl font-bold text-[#F4F4F5]">{selectedDiscipline.longestStreak}</p>
                <p className="text-xs text-[#A7A7AD]">Best Streak</p>
              </div>
            </div>
            
            {/* Recent Logs */}
            <div>
              <h4 className="font-semibold text-[#F4F4F5] mb-3">Recent Activity</h4>
              <div className="space-y-2">
                {selectedDiscipline.logs.slice(-7).reverse().map((log, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2 rounded-lg bg-white/[0.04]"
                  >
                    <span className="text-sm text-[#A7A7AD]">
                      {new Date(log.date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                    {log.completed ? (
                      <span className="flex items-center gap-1 text-sm text-emerald-400">
                        <Check className="w-4 h-4" />
                        Completed
                      </span>
                    ) : (
                      <span className="text-sm text-[#A7A7AD]">Missed</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-white/[0.06]">
              <Button variant="secondary" onClick={() => setSelectedDiscipline(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
