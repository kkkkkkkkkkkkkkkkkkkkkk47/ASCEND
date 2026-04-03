import { useState } from 'react';
import { useAscendStore } from '../store';
import { Header, PageContainer } from '../components/layout';
import { ReflectionCard } from '../components/cards';
import { Modal, Button, EmptyState } from '../components/common';
import { Plus, Tag, Calendar, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { reflectionPrompts } from '../data/mockData';
import type { ReflectionEntry, PromptCategory } from '../types';

const categoryFilters: { id: PromptCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Entries' },
  { id: 'self-overcoming', label: 'Self-Overcoming' },
  { id: 'weakness', label: 'Weakness' },
  { id: 'discipline', label: 'Discipline' },
  { id: 'clarity', label: 'Clarity' },
  { id: 'purpose', label: 'Purpose' },
  { id: 'victory-log', label: 'Victories' },
];

export function Reflection() {
  const { reflections, addReflection } = useAscendStore();
  const [selectedEntry, setSelectedEntry] = useState<ReflectionEntry | null>(null);
  const [isWriting, setIsWriting] = useState(false);
  const [filter, setFilter] = useState<PromptCategory | 'all'>('all');
  
  // New entry form state
  const [newEntry, setNewEntry] = useState({
    title: '',
    content: '',
    category: 'discipline' as PromptCategory,
    prompt: reflectionPrompts[0].question,
    clarity: 5,
    discipline: 5,
  });
  
  const filteredEntries = filter === 'all'
    ? reflections
    : reflections.filter(r => r.promptCategory === filter);
  
  const handleSubmit = () => {
    if (!newEntry.title || !newEntry.content) return;
    
    addReflection({
      title: newEntry.title,
      content: newEntry.content,
      date: new Date(),
      promptCategory: newEntry.category,
      promptQuestion: newEntry.prompt,
      tags: [],
      linkedTraitIds: [],
      linkedPathIds: [],
      emotionalClarity: newEntry.clarity,
      disciplineRating: newEntry.discipline,
    });
    
    setIsWriting(false);
    setNewEntry({
      title: '',
      content: '',
      category: 'discipline',
      prompt: reflectionPrompts[0].question,
      clarity: 5,
      discipline: 5,
    });
  };
  
  return (
    <>
      <Header
        title="Reflection"
        subtitle={`${reflections.length} entries · ${Math.round(reflections.reduce((acc, r) => acc + (r.disciplineRating || 0), 0) / reflections.length)}/10 avg discipline`}
      />
      
      <PageContainer>
        {/* Daily Prompt Card */}
        <div className="glass-panel p-6 mb-8 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#B8B4F5]/10 rounded-full blur-3xl" />
          
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-[#B8B4F5]" />
              <span className="label-mono text-[#B8B4F5]">Daily Prompt</span>
            </div>
            
            <p className="text-xl text-[#F4F4F5] mb-4">
              {reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)].question}
            </p>
            
            <Button onClick={() => setIsWriting(true)} leftIcon={<Plus className="w-4 h-4" />}>
              Start Reflection
            </Button>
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
        
        {/* Entries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEntries.map(entry => (
            <ReflectionCard
              key={entry.id}
              entry={entry}
              onClick={() => setSelectedEntry(entry)}
            />
          ))}
        </div>
        
        {filteredEntries.length === 0 && (
          <EmptyState
            icon={Plus}
            title="No reflections yet"
            description="Start your reflection practice to build self-awareness and track your growth."
            action={
              <Button onClick={() => setIsWriting(true)} leftIcon={<Plus className="w-4 h-4" />}>
                Write First Entry
              </Button>
            }
          />
        )}
      </PageContainer>
      
      {/* New Entry Modal */}
      <Modal
        isOpen={isWriting}
        onClose={() => setIsWriting(false)}
        title="New Reflection"
        size="lg"
      >
        <div className="space-y-6">
          {/* Category Selection */}
          <div>
            <label className="block text-sm text-[#A7A7AD] mb-2">Category</label>
            <select
              value={newEntry.category}
              onChange={(e) => {
                const category = e.target.value as PromptCategory;
                const prompt = reflectionPrompts.find(p => p.category === category)?.question || reflectionPrompts[0].question;
                setNewEntry({ ...newEntry, category, prompt });
              }}
              className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[#F4F4F5] focus:outline-none focus:border-[#B8B4F5]/50"
            >
              {reflectionPrompts.map(p => (
                <option key={p.id} value={p.category}>{p.question}</option>
              ))}
            </select>
          </div>
          
          {/* Title */}
          <div>
            <label className="block text-sm text-[#A7A7AD] mb-2">Title</label>
            <input
              type="text"
              value={newEntry.title}
              onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
              placeholder="Give your reflection a title..."
              className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[#F4F4F5] placeholder:text-[#A7A7AD]/50 focus:outline-none focus:border-[#B8B4F5]/50"
            />
          </div>
          
          {/* Content */}
          <div>
            <label className="block text-sm text-[#A7A7AD] mb-2">Reflection</label>
            <textarea
              value={newEntry.content}
              onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
              placeholder="Write your thoughts here..."
              rows={8}
              className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[#F4F4F5] placeholder:text-[#A7A7AD]/50 focus:outline-none focus:border-[#B8B4F5]/50 resize-none"
            />
          </div>
          
          {/* Ratings */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#A7A7AD] mb-2">
                Emotional Clarity: {newEntry.clarity}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={newEntry.clarity}
                onChange={(e) => setNewEntry({ ...newEntry, clarity: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm text-[#A7A7AD] mb-2">
                Discipline: {newEntry.discipline}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={newEntry.discipline}
                onChange={(e) => setNewEntry({ ...newEntry, discipline: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-white/[0.06]">
            <Button variant="secondary" onClick={() => setIsWriting(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={!newEntry.title || !newEntry.content}>
              Save Reflection
            </Button>
          </div>
        </div>
      </Modal>
      
      {/* Entry Detail Modal */}
      <Modal
        isOpen={!!selectedEntry}
        onClose={() => setSelectedEntry(null)}
        title={selectedEntry?.title}
        size="md"
      >
        {selectedEntry && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-sm text-[#A7A7AD]">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {selectedEntry.date.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              <div className="flex items-center gap-1">
                <Tag className="w-4 h-4" />
                {selectedEntry.promptCategory}
              </div>
            </div>
            
            <div className="glass-card p-4">
              <p className="text-sm text-[#A7A7AD] mb-2">Prompt</p>
              <p className="text-[#F4F4F5] italic">&ldquo;{selectedEntry.promptQuestion}&rdquo;</p>
            </div>
            
            <p className="text-[#F4F4F5] leading-relaxed whitespace-pre-wrap">
              {selectedEntry.content}
            </p>
            
            {(selectedEntry.emotionalClarity || selectedEntry.disciplineRating) && (
              <div className="flex gap-4">
                {selectedEntry.emotionalClarity && (
                  <div className="glass-card p-3 flex-1 text-center">
                    <p className="text-xs text-[#A7A7AD] mb-1">Clarity</p>
                    <p className="text-xl font-bold text-[#F4F4F5]">{selectedEntry.emotionalClarity}/10</p>
                  </div>
                )}
                {selectedEntry.disciplineRating && (
                  <div className="glass-card p-3 flex-1 text-center">
                    <p className="text-xs text-[#A7A7AD] mb-1">Discipline</p>
                    <p className="text-xl font-bold text-[#F4F4F5]">{selectedEntry.disciplineRating}/10</p>
                  </div>
                )}
              </div>
            )}
            
            <div className="flex gap-3 pt-4 border-t border-white/[0.06]">
              <Button variant="secondary" onClick={() => setSelectedEntry(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
