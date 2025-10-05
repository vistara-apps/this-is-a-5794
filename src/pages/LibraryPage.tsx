import React, { useState } from 'react';
import { Library, Play, Download, Share2, Trash2, Filter } from 'lucide-react';
import { AudioPlayer } from '../components/AudioPlayer';

interface LibraryTrack {
  id: string;
  title: string;
  type: 'loop' | 'beat' | 'midi' | 'mastered';
  duration: string;
  created_at: string;
  audio_url?: string;
  midi_url?: string;
}

export function LibraryPage() {
  const [filter, setFilter] = useState<'all' | 'loop' | 'beat' | 'midi' | 'mastered'>('all');
  
  const tracks: LibraryTrack[] = [
    {
      id: '1',
      title: 'Chill Lofi Beat - 90 BPM',
      type: 'loop',
      duration: '0:30',
      created_at: '2024-01-15',
      audio_url: '/demo-audio/lofi-loop.mp3'
    },
    {
      id: '2',
      title: 'Vocal Melody in C Minor',
      type: 'midi',
      duration: '0:15',
      created_at: '2024-01-14',
      midi_url: '/demo-midi/melody.mid'
    },
    {
      id: '3',
      title: 'Track 1 (Mastered)',
      type: 'mastered',
      duration: '3:45',
      created_at: '2024-01-13',
      audio_url: '/demo-audio/mastered-track.mp3'
    }
  ];

  const filteredTracks = filter === 'all' ? tracks : tracks.filter(track => track.type === filter);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'loop': return 'bg-primary/20 text-primary';
      case 'beat': return 'bg-accent/20 text-accent';
      case 'midi': return 'bg-success/20 text-success';
      case 'mastered': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-border text-textMuted';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Library className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">My Library</h1>
            <p className="text-textMuted">Your generated loops, beats, and tracks</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-textMuted" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary"
          >
            <option value="all">All Types</option>
            <option value="loop">Loops</option>
            <option value="beat">Beats</option>
            <option value="midi">MIDI</option>
            <option value="mastered">Mastered</option>
          </select>
        </div>
      </div>

      {/* Tracks Grid */}
      {filteredTracks.length === 0 ? (
        <div className="text-center py-12">
          <Library className="w-16 h-16 text-textMuted mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No tracks yet</h3>
          <p className="text-textMuted mb-6">
            {filter === 'all' 
              ? 'Start generating some loops and beats to build your library'
              : `No ${filter} files found. Try generating some!`
            }
          </p>
          <a
            href="/generate"
            className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors inline-flex items-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>Start Creating</span>
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTracks.map((track) => (
            <div
              key={track.id}
              className="bg-surface border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(track.type)}`}>
                    {track.type.toUpperCase()}
                  </span>
                  <h3 className="font-medium">{track.title}</h3>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-textMuted">
                  <span>{track.duration}</span>
                  <span>•</span>
                  <span>{track.created_at}</span>
                </div>
              </div>

              {track.audio_url ? (
                <AudioPlayer
                  audioUrl={track.audio_url}
                  title={track.title}
                  onDownload={() => console.log('Download', track.id)}
                  compact
                />
              ) : track.midi_url ? (
                <div className="flex items-center justify-between bg-bg rounded-lg p-3 border border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-bold text-success">MIDI</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">{track.title}</div>
                      <div className="text-xs text-textMuted">MIDI File • {track.duration}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => console.log('Download MIDI', track.id)}
                      className="p-2 text-textMuted hover:text-text transition-colors"
                      title="Download MIDI"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Actions */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <div className="flex items-center space-x-2">
                  <button className="text-xs text-textMuted hover:text-text transition-colors flex items-center space-x-1">
                    <Share2 className="w-3 h-3" />
                    <span>Share</span>
                  </button>
                  <button className="text-xs text-textMuted hover:text-text transition-colors flex items-center space-x-1">
                    <Share2 className="w-3 h-3" />
                    <span>Submit to Feed</span>
                  </button>
                </div>
                
                <button className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center space-x-1">
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}