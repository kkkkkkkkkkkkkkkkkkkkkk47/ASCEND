import { useState } from 'react';
import { useAscendStore } from '../store';
import { Header, PageContainer } from '../components/layout';
import { PathCard } from '../components/cards';
import { Modal, Button } from '../components/common';
import { Plus, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import type { AscensionPath } from '../types';

const categoryFilters = [
  { id: 'all', label: 'All Paths' },
  { id: 'intellect', label: 'Intellect' },
  { id: 'physical', label: 'Physical' },
  { id: 'financial', label: 'Financial' },
  { id: 'creative', label: 'Creative' },
];

export function Paths() {
  const { paths, activatePath, deactivatePath, completeMilestone } = useAscendStore();
  const [selectedPath, setSelectedPath] = useState<AscensionPath | null>(null);
  const [filter, setFilter] = useState('all');
  
  const filteredPaths = paths.filter(p => 
    filter === 'all' || p.category === filter
  );
  
  const activePaths = paths.filter(p => p.isActive);
  const totalProgress = paths.reduce((acc, p) => acc + p.progress, 0) / paths.length;
  
  return (
    <>
      <Header
        title="Ascension Paths"
        subtitle={`${activePaths.length} active · ${Math.round(totalProgress)}% average progress`}
      />
      
      <PageContainer>
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">{activePaths.length}</p>
            <p className="text-xs text-[#A7A7AD]">Active Paths</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">
              {paths.reduce((acc, p) => acc + p.milestones.filter(m => m.completed).length, 0)}
            </p>
            <p className="text-xs text-[#A7A7AD]">Milestones Reached</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">{Math.round(totalProgress)}%</p>
            <p className="text-xs text-[#A7A7AD]">Average Progress</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-3xl font-bold text-[#F4F4F5]">
              {paths.filter(p => p.progress === 100).length}
            </p>
            <p className="text-xs text-[#A7A7AD]">Completed</p>
          </div>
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
        
        {/* Paths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPaths.map(path => (
            <PathCard
              key={path.id}
              path={path}
              onClick={() => setSelectedPath(path)}
            />
          ))}
        </div>
        
        {/* Add Path Button */}
        <div className="mt-8 flex justify-center">
          <Button leftIcon={<Plus className="w-4 h-4" />}>
            Create New Path
          </Button>
        </div>
      </PageContainer>
      
      {/* Path Detail Modal */}
      <Modal
        isOpen={!!selectedPath}
        onClose={() => setSelectedPath(null)}
        title={selectedPath?.title}
        size="lg"
      >
        {selectedPath && (
          <div className="space-y-6">
            <p className="text-[#A7A7AD]">{selectedPath.description}</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4">
                <p className="text-xs text-[#A7A7AD] mb-1">Current Phase</p>
                <p className="text-[#F4F4F5] font-medium">{selectedPath.currentPhase}</p>
              </div>
              <div className="glass-card p-4">
                <p className="text-xs text-[#A7A7AD] mb-1">Est. Completion</p>
                <p className="text-[#F4F4F5] font-medium">{selectedPath.estimatedCompletion}</p>
              </div>
            </div>
            
            {/* Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#A7A7AD]">Overall Progress</span>
                <span className="text-sm font-medium text-[#F4F4F5]">{selectedPath.progress}%</span>
              </div>
              <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#B8B4F5] to-[#B8B4F5]/70 rounded-full"
                  style={{ width: `${selectedPath.progress}%` }}
                />
              </div>
            </div>
            
            {/* Milestones */}
            <div>
              <h4 className="font-semibold text-[#F4F4F5] mb-4">Milestones</h4>
              <div className="space-y-3">
                {selectedPath.milestones.map((milestone, i) => (
                  <div
                    key={milestone.id}
                    className={cn(
                      'flex items-start gap-3 p-3 rounded-lg',
                      milestone.completed
                        ? 'bg-emerald-500/10'
                        : 'bg-white/[0.04]'
                    )}
                  >
                    <div
                      className={cn(
                        'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                        milestone.completed
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-white/[0.06] text-[#A7A7AD]'
                      )}
                    >
                      {milestone.completed ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <span className="text-xs">{i + 1}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={cn(
                        'font-medium',
                        milestone.completed ? 'text-emerald-400' : 'text-[#F4F4F5]'
                      )}>
                        {milestone.title}
                      </p>
                      <p className="text-sm text-[#A7A7AD]">{milestone.description}</p>
                    </div>
                    {!milestone.completed && (
                      <button
                        onClick={() => completeMilestone(selectedPath.id, milestone.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#B8B4F5]/15 text-[#B8B4F5] text-sm hover:bg-[#B8B4F5]/25 transition-colors"
                      >
                        Complete
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-white/[0.06]">
              {selectedPath.isActive ? (
                <Button
                  variant="secondary"
                  onClick={() => {
                    deactivatePath(selectedPath.id);
                    setSelectedPath(null);
                  }}
                >
                  Deactivate Path
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    activatePath(selectedPath.id);
                    setSelectedPath(null);
                  }}
                >
                  Activate Path
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
