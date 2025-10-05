import React, { useState } from 'react';
import { LoopGenerator } from '../components/generators/LoopGenerator';
import { HumToMidiGenerator } from '../components/generators/HumToMidiGenerator';
import { MasteringGenerator } from '../components/generators/MasteringGenerator';
import { Zap, Mic, Music2 } from 'lucide-react';

type GeneratorTab = 'loop' | 'hum2midi' | 'mastering';

export function GeneratorPage() {
  const [activeTab, setActiveTab] = useState<GeneratorTab>('loop');

  const tabs = [
    {
      id: 'loop' as const,
      label: 'Loop Generator',
      icon: Zap,
      component: LoopGenerator,
    },
    {
      id: 'hum2midi' as const,
      label: 'Hum to MIDI',
      icon: Mic,
      component: HumToMidiGenerator,
    },
    {
      id: 'mastering' as const,
      label: 'AI Mastering',
      icon: Music2,
      component: MasteringGenerator,
    },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex flex-col sm:flex-row gap-2 mb-8 p-1 bg-surface rounded-lg border border-border">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
                isActive
                  ? 'bg-primary text-white shadow-glow'
                  : 'text-textMuted hover:text-text hover:bg-bg'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Generator */}
      <div className="animate-fade-in">
        {ActiveComponent && <ActiveComponent />}
      </div>
    </div>
  );
}