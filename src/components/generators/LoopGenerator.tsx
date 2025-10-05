import React, { useState } from 'react';
import { Zap, Download, Save, Play, Pause } from 'lucide-react';
import { useGenerationStore } from '../../store/generationStore';
import { useAuthStore } from '../../store/authStore';
import { GeneratorCard } from '../GeneratorCard';
import { AudioPlayer } from '../AudioPlayer';

export function LoopGenerator() {
  const [prompt, setPrompt] = useState('chill lofi beat, 90 bpm, C minor');
  const [mood, setMood] = useState('chill');
  const [genre, setGenre] = useState('lofi');
  const [bpm, setBpm] = useState(90);
  const [key, setKey] = useState('C minor');
  
  const { isGenerating, setGenerating, addGeneration } = useGenerationStore();
  const { user, updateCredits } = useAuthStore();

  const moods = ['chill', 'energetic', 'dark', 'happy', 'melancholic', 'aggressive'];
  const genres = ['lofi', 'trap', 'house', 'techno', 'ambient', 'jazz', 'rock', 'pop'];
  const keys = ['C major', 'C minor', 'G major', 'F major', 'A minor', 'D minor', 'E minor'];

  const handleGenerate = async () => {
    if (!user || (user.tier === 'free' && user.credits_remaining <= 0)) {
      alert('No credits remaining. Please purchase more credits.');
      return;
    }

    setGenerating(true);

    const generation = {
      id: Date.now().toString(),
      type: 'loop' as const,
      input_params: { mood, genre, bpm, key, prompt },
      status: 'pending' as const,
      cost_credits: 0.25,
      created_at: new Date(),
    };

    addGeneration(generation);

    // Simulate AI generation
    setTimeout(() => {
      const updatedGeneration = {
        ...generation,
        status: 'completed' as const,
        audio_url: '/demo-audio/lofi-loop.mp3', // Demo file
      };

      addGeneration(updatedGeneration);
      
      if (user.tier === 'free') {
        updateCredits(user.credits_remaining - 1);
      }
      
      setGenerating(false);
    }, 3000);
  };

  const updatePrompt = () => {
    setPrompt(`${mood} ${genre} beat, ${bpm} bpm, ${key}`);
  };

  React.useEffect(() => {
    updatePrompt();
  }, [mood, genre, bpm, key]);

  return (
    <GeneratorCard
      title="AI Loop & Beat Generator"
      description="Generate professional loops and beats from text descriptions"
      icon={Zap}
    >
      <div className="space-y-6">
        {/* Text Prompt */}
        <div>
          <label className="block text-sm font-medium mb-2">Describe your loop</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full px-4 py-3 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
            rows={3}
            placeholder="chill lofi beat, 90 bpm, C minor"
          />
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mood */}
          <div>
            <label className="block text-sm font-medium mb-2">Mood</label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              {moods.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Genre */}
          <div>
            <label className="block text-sm font-medium mb-2">Genre</label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              {genres.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* BPM */}
          <div>
            <label className="block text-sm font-medium mb-2">BPM: {bpm}</label>
            <input
              type="range"
              min="60"
              max="180"
              value={bpm}
              onChange={(e) => setBpm(parseInt(e.target.value))}
              className="w-full h-2 bg-bg rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Key */}
          <div>
            <label className="block text-sm font-medium mb-2">Key</label>
            <select
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              {keys.map(k => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={isGenerating || (user?.tier === 'free' && user?.credits_remaining <= 0)}
          className="w-full px-6 py-4 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all hover:shadow-glow flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Generating loop...</span>
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              <span>Generate Loop ({user?.tier === 'free' ? '1 credit' : 'Free'})</span>
            </>
          )}
        </button>

        {/* Demo Audio Player */}
        {!isGenerating && (
          <div className="mt-6">
            <h3 className="text-sm font-medium mb-3">Recent Generation</h3>
            <AudioPlayer
              audioUrl="/demo-audio/lofi-loop.mp3"
              title="Chill Lofi Beat - 90 BPM"
              onDownload={() => console.log('Download')}
              onSave={() => console.log('Save to library')}
            />
          </div>
        )}
      </div>
    </GeneratorCard>
  );
}