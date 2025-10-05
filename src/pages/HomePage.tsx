import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mic, Music2, Radio, ArrowRight, Play, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

export function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'AI Loop & Beat Generator',
      description: 'Text-to-audio generation. Input mood + genre, get professional 4-bar loops in 15 seconds.',
      demo: 'chill lofi beat, 90 bpm, C minor',
      gradient: 'from-primary to-purple-600',
    },
    {
      icon: Mic,
      title: 'Hum-to-MIDI Converter',
      description: 'Record vocal melodies via microphone. AI transcribes to MIDI for any DAW.',
      demo: 'Hum your melody idea',
      gradient: 'from-accent to-pink-600',
    },
    {
      icon: Music2,
      title: 'One-Click AI Mastering',
      description: 'Upload raw audio, select genre preset. Get radio-ready master in 60 seconds.',
      demo: 'Professional sound for $0.25',
      gradient: 'from-success to-emerald-600',
    },
    {
      icon: Radio,
      title: 'Genre Discovery Feed',
      description: 'Submit tracks to hyper-specific communities. Get discovered by the right audience.',
      demo: 'lofi hip hop, vaporwave, UK garage',
      gradient: 'from-blue-500 to-cyan-600',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-12 md:py-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Turn hums into{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            hits
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-textMuted mb-8 max-w-3xl mx-auto">
          Make music in minutes, not months. AI-powered tools for bedroom producers and non-musicians.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            to="/generate"
            className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold text-lg transition-all hover:shadow-glow flex items-center space-x-2"
          >
            <Zap className="w-5 h-5" />
            <span>Try Loop Generator Free</span>
          </Link>
          
          <button className="px-8 py-4 border border-border hover:border-primary/50 text-text rounded-lg font-semibold text-lg transition-all flex items-center space-x-2 group">
            <Play className="w-5 h-5 group-hover:text-primary transition-colors" />
            <span>Watch Demo</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">15s</div>
            <div className="text-sm text-textMuted">Generation time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">$0.25</div>
            <div className="text-sm text-textMuted">Per generation</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">3 free</div>
            <div className="text-sm text-textMuted">Daily generations</div>
          </div>
        </div>
      </motion.section>

      {/* Features Grid */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything you need to create
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group"
              >
                <Link
                  to="/generate"
                  className="block bg-surface border border-border rounded-lg p-6 hover:border-primary/50 transition-all hover:shadow-card"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center group-hover:shadow-glow transition-shadow`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-textMuted mb-3 leading-relaxed">
                        {feature.description}
                      </p>
                      <div className="text-sm text-primary/80 bg-primary/10 rounded-md px-3 py-1 inline-block">
                        {feature.demo}
                      </div>
                    </div>
                    
                    <ArrowRight className="w-5 h-5 text-textMuted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="py-16 text-center"
      >
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 md:p-12">
          <Headphones className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to forge your first loop?
          </h2>
          <p className="text-textMuted mb-8 max-w-2xl mx-auto">
            Join thousands of creators turning ideas into tracks. Start with 3 free generations today.
          </p>
          <Link
            to="/generate"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold text-lg transition-all hover:shadow-glow"
          >
            <Zap className="w-5 h-5" />
            <span>Start Creating Now</span>
          </Link>
        </div>
      </motion.section>
    </div>
  );
}