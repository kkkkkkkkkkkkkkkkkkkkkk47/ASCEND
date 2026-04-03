import { useState } from 'react';
import { useAscendStore } from '../store';
import { Button } from '../components/common';
import { archetypes, traits, ascensionPaths, disciplines } from '../data/mockData';
import { cn } from '../lib/utils';
import { Check, ChevronRight, ChevronLeft, Flame, Target, Zap } from 'lucide-react';
import type { Archetype, Trait, AscensionPath } from '../types';

const steps = [
  { id: 'welcome', title: 'Welcome' },
  { id: 'philosophy', title: 'Philosophy' },
  { id: 'archetype', title: 'Archetype' },
  { id: 'traits', title: 'Traits' },
  { id: 'paths', title: 'Paths' },
  { id: 'disciplines', title: 'Disciplines' },
  { id: 'complete', title: 'Complete' },
];

export function Onboarding() {
  const { completeOnboarding } = useAscendStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedArchetype, setSelectedArchetype] = useState<Archetype | null>(null);
  const [selectedTraits, setSelectedTraits] = useState<Trait[]>([]);
  const [selectedPaths, setSelectedPaths] = useState<AscensionPath[]>([]);
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);
  
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleComplete = () => {
    completeOnboarding({
      identity: {
        archetypeId: selectedArchetype?.id || 'builder',
        customMotto: selectedArchetype?.motto || '',
        traits: selectedTraits,
        ascensionLevel: 1,
        totalPowerScore: 50,
        focusPathId: selectedPaths[0]?.id || null,
        manifesto: 'I am committed to the relentless pursuit of excellence.',
        values: ['Discipline', 'Growth', 'Mastery'],
        currentTrial: null,
      },
    });
  };
  
  const toggleTrait = (trait: Trait) => {
    if (selectedTraits.find(t => t.id === trait.id)) {
      setSelectedTraits(selectedTraits.filter(t => t.id !== trait.id));
    } else if (selectedTraits.length < 4) {
      setSelectedTraits([...selectedTraits, trait]);
    }
  };
  
  const togglePath = (path: AscensionPath) => {
    if (selectedPaths.find(p => p.id === path.id)) {
      setSelectedPaths(selectedPaths.filter(p => p.id !== path.id));
    } else if (selectedPaths.length < 3) {
      setSelectedPaths([...selectedPaths, path]);
    }
  };
  
  const toggleDiscipline = (id: string) => {
    if (selectedDisciplines.includes(id)) {
      setSelectedDisciplines(selectedDisciplines.filter(d => d !== id));
    } else if (selectedDisciplines.length < 5) {
      setSelectedDisciplines([...selectedDisciplines, id]);
    }
  };
  
  const renderStep = () => {
    switch (steps[currentStep].id) {
      case 'welcome':
        return (
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-20 h-20 rounded-2xl bg-[#B8B4F5]/20 flex items-center justify-center mx-auto mb-6">
              <Flame className="w-10 h-10 text-[#B8B4F5]" />
            </div>
            <h1 className="text-4xl font-bold text-[#F4F4F5] mb-4">
              Forge the Self
            </h1>
            <p className="text-lg text-[#A7A7AD] mb-8">
              A system for identity formation, disciplined action, and daily self-overcoming.
              Build your Overman through intentional routines, tracked growth, and honest reflection.
            </p>
            <Button onClick={nextStep} rightIcon={<ChevronRight className="w-4 h-4" />}>
              Begin Ascension
            </Button>
          </div>
        );
        
      case 'philosophy':
        return (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-[#F4F4F5] mb-6 text-center">
              The Philosophy
            </h2>
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h3 className="font-semibold text-[#F4F4F5] mb-2">Self-Overcoming</h3>
                <p className="text-[#A7A7AD]">
                  You are not fixed. You are becoming. Each day is an opportunity to transcend 
                  your current self and move toward what you could be.
                </p>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold text-[#F4F4F5] mb-2">Discipline as Freedom</h3>
                <p className="text-[#A7A7AD]">
                  Discipline is not restriction—it is the foundation of true autonomy. 
                  Through disciplined action, you build the capacity to choose your own path.
                </p>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold text-[#F4F4F5] mb-2">Amor Fati</h3>
                <p className="text-[#A7A7AD]">
                  Love your fate. Embrace the struggle. The resistance you face is the 
                  material from which you forge your strength.
                </p>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-8">
              <Button variant="secondary" onClick={prevStep} leftIcon={<ChevronLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button onClick={nextStep} rightIcon={<ChevronRight className="w-4 h-4" />}>
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 'archetype':
        return (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#F4F4F5] mb-2 text-center">
              Choose Your Archetype
            </h2>
            <p className="text-[#A7A7AD] text-center mb-8">
              Your archetype shapes your daily focus and your measure of progress.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {archetypes.map(archetype => (
                <button
                  key={archetype.id}
                  onClick={() => setSelectedArchetype(archetype)}
                  className={cn(
                    'glass-card p-5 text-left transition-all',
                    selectedArchetype?.id === archetype.id
                      ? 'border-[#B8B4F5] bg-[#B8B4F5]/10'
                      : 'hover:bg-white/[0.06]'
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center',
                      selectedArchetype?.id === archetype.id
                        ? 'bg-[#B8B4F5]/20'
                        : 'bg-white/[0.06]'
                    )}>
                      <Target className={cn(
                        'w-6 h-6',
                        selectedArchetype?.id === archetype.id
                          ? 'text-[#B8B4F5]'
                          : 'text-[#A7A7AD]'
                      )} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#F4F4F5] mb-1">{archetype.name}</h3>
                      <p className="text-sm text-[#A7A7AD] mb-2">{archetype.description}</p>
                      <p className="text-sm text-[#B8B4F5] italic">&ldquo;{archetype.motto}&rdquo;</p>
                    </div>
                    {selectedArchetype?.id === archetype.id && (
                      <div className="w-6 h-6 rounded-full bg-[#B8B4F5] flex items-center justify-center">
                        <Check className="w-4 h-4 text-[#0B0B0D]" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={prevStep} leftIcon={<ChevronLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button 
                onClick={nextStep} 
                disabled={!selectedArchetype}
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 'traits':
        return (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#F4F4F5] mb-2 text-center">
              Select Your Core Traits
            </h2>
            <p className="text-[#A7A7AD] text-center mb-8">
              Choose up to 4 traits that define your current focus. ({selectedTraits.length}/4 selected)
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {traits.map(trait => {
                const isSelected = selectedTraits.find(t => t.id === trait.id);
                return (
                  <button
                    key={trait.id}
                    onClick={() => toggleTrait(trait)}
                    disabled={!isSelected && selectedTraits.length >= 4}
                    className={cn(
                      'glass-card p-4 text-left transition-all',
                      isSelected
                        ? 'border-[#B8B4F5] bg-[#B8B4F5]/10'
                        : 'hover:bg-white/[0.06]',
                      !isSelected && selectedTraits.length >= 4 && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-[#F4F4F5]">{trait.name}</span>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-[#B8B4F5] flex items-center justify-center">
                          <Check className="w-3 h-3 text-[#0B0B0D]" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-[#A7A7AD]">{trait.description}</p>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={prevStep} leftIcon={<ChevronLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button 
                onClick={nextStep} 
                disabled={selectedTraits.length === 0}
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 'paths':
        return (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#F4F4F5] mb-2 text-center">
              Choose Your Ascension Paths
            </h2>
            <p className="text-[#A7A7AD] text-center mb-8">
              Select up to 3 paths to focus on. ({selectedPaths.length}/3 selected)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {ascensionPaths.map(path => {
                const isSelected = selectedPaths.find(p => p.id === path.id);
                return (
                  <button
                    key={path.id}
                    onClick={() => togglePath(path)}
                    disabled={!isSelected && selectedPaths.length >= 3}
                    className={cn(
                      'glass-card p-5 text-left transition-all',
                      isSelected
                        ? 'border-[#B8B4F5] bg-[#B8B4F5]/10'
                        : 'hover:bg-white/[0.06]',
                      !isSelected && selectedPaths.length >= 3 && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-[#F4F4F5] mb-1">{path.title}</h3>
                        <p className="text-sm text-[#A7A7AD] mb-2">{path.description}</p>
                        <span className="text-xs text-[#B8B4F5]">{path.estimatedCompletion}</span>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#B8B4F5] flex items-center justify-center">
                          <Check className="w-4 h-4 text-[#0B0B0D]" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={prevStep} leftIcon={<ChevronLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button 
                onClick={nextStep} 
                disabled={selectedPaths.length === 0}
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 'disciplines':
        return (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#F4F4F5] mb-2 text-center">
              Set Your Initial Disciplines
            </h2>
            <p className="text-[#A7A7AD] text-center mb-8">
              Choose up to 5 disciplines to start with. ({selectedDisciplines.length}/5 selected)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {disciplines.map(discipline => {
                const isSelected = selectedDisciplines.includes(discipline.id);
                return (
                  <button
                    key={discipline.id}
                    onClick={() => toggleDiscipline(discipline.id)}
                    disabled={!isSelected && selectedDisciplines.length >= 5}
                    className={cn(
                      'glass-card p-4 text-left transition-all',
                      isSelected
                        ? 'border-[#B8B4F5] bg-[#B8B4F5]/10'
                        : 'hover:bg-white/[0.06]',
                      !isSelected && selectedDisciplines.length >= 5 && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-[#F4F4F5]">{discipline.title}</h3>
                        <p className="text-sm text-[#A7A7AD]">{discipline.description}</p>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#B8B4F5] flex items-center justify-center">
                          <Check className="w-4 h-4 text-[#0B0B0D]" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={prevStep} leftIcon={<ChevronLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button 
                onClick={nextStep} 
                disabled={selectedDisciplines.length === 0}
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 'complete':
        return (
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-20 h-20 rounded-2xl bg-[#B8B4F5]/20 flex items-center justify-center mx-auto mb-6">
              <Zap className="w-10 h-10 text-[#B8B4F5]" />
            </div>
            <h1 className="text-4xl font-bold text-[#F4F4F5] mb-4">
              You Are Ready
            </h1>
            <p className="text-lg text-[#A7A7AD] mb-8">
              Your identity is set. Your paths are chosen. Your disciplines are defined.
              The journey of self-overcoming begins now.
            </p>
            <div className="glass-panel p-6 mb-8 text-left">
              <h3 className="font-semibold text-[#F4F4F5] mb-4">Your Configuration</h3>
              <div className="space-y-2 text-sm">
                <p className="text-[#A7A7AD]">
                  <span className="text-[#F4F4F5]">Archetype:</span> {selectedArchetype?.name}
                </p>
                <p className="text-[#A7A7AD]">
                  <span className="text-[#F4F4F5]">Traits:</span> {selectedTraits.map(t => t.name).join(', ')}
                </p>
                <p className="text-[#A7A7AD]">
                  <span className="text-[#F4F4F5]">Paths:</span> {selectedPaths.map(p => p.title).join(', ')}
                </p>
                <p className="text-[#A7A7AD]">
                  <span className="text-[#F4F4F5]">Disciplines:</span> {selectedDisciplines.length} selected
                </p>
              </div>
            </div>
            <Button onClick={handleComplete} rightIcon={<ChevronRight className="w-4 h-4" />}>
              Enter the Arena
            </Button>
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen bg-[#0B0B0D] flex flex-col">
      {/* Progress Bar */}
      <div className="h-1 bg-white/[0.06]">
        <div
          className="h-full bg-[#B8B4F5] transition-all duration-300"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>
      
      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-5xl">
          {renderStep()}
        </div>
      </div>
      
      {/* Step Indicator */}
      <div className="p-4 text-center">
        <p className="text-sm text-[#A7A7AD]">
          Step {currentStep + 1} of {steps.length}
        </p>
      </div>
    </div>
  );
}
