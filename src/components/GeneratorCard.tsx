import React from 'react';
import { LucideIcon } from 'lucide-react';

interface GeneratorCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

export function GeneratorCard({ title, description, icon: Icon, children }: GeneratorCardProps) {
  return (
    <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
      {/* Header */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-glow">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-1">{title}</h2>
          <p className="text-textMuted">{description}</p>
        </div>
      </div>

      {/* Content */}
      {children}
    </div>
  );
}