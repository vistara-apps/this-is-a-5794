import React, { useState } from 'react';
import { Radio, TrendingUp, Clock, Heart, Play, Share2, User } from 'lucide-react';
import { AudioPlayer } from '../components/AudioPlayer';
import { GenreChip } from '../components/GenreChip';

interface FeedTrack {
  id: string;
  title: string;
  artist: string;
  genre: string;
  audio_url: string;
  upvote_count: number;
  play_count: number;
  created_at: string;
  is_featured: boolean;
  user_has_upvoted: boolean;
}

export function FeedPage() {
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState<'trending' | 'new'>('trending');

  const genres = [
    'all',
    'lofi hip hop',
    'synthwave',
    'vaporwave',
    'UK garage',
    'dreampop',
    'ambient',
    'trap',
    'house',
    'techno'
  ];

  const tracks: FeedTrack[] = [
    {
      id: '1',
      title: 'Midnight Study Session',
      artist: 'bedroom_producer',
      genre: 'lofi hip hop',
      audio_url: '/demo-audio/lofi-loop.mp3',
      upvote_count: 42,
      play_count: 127,
      created_at: '2024-01-15',
      is_featured: true,
      user_has_upvoted: false
    },
    {
      id: '2',
      title: 'Neon Dreams',
      artist: 'synthmaster',
      genre: 'synthwave',
      audio_url: '/demo-audio/synthwave.mp3',
      upvote_count: 28,
      play_count: 89,
      created_at: '2024-01-14',
      is_featured: false,
      user_has_upvoted: true
    },
    {
      id: '3',
      title: 'Rain on Windows',
      artist: 'ambient_soul',
      genre: 'ambient',
      audio_url: '/demo-audio/ambient.mp3',
      upvote_count: 15,
      play_count: 56,
      created_at: '2024-01-13',
      is_featured: false,
      user_has_upvoted: false
    }
  ];

  const filteredTracks = selectedGenre === 'all' 
    ? tracks 
    : tracks.filter(track => track.genre === selectedGenre);

  const sortedTracks = [...filteredTracks].sort((a, b) => {
    if (sortBy === 'trending') {
      return b.upvote_count - a.upvote_count;
    } else {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  const handleUpvote = (trackId: string) => {
    console.log('Upvote track:', trackId);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Genre Feed</h1>
            <p className="text-textMuted">Discover tracks from the community</p>
          </div>
        </div>

        {/* Sort Toggle */}
        <div className="flex items-center space-x-2 bg-surface rounded-lg p-1 border border-border">
          <button
            onClick={() => setSortBy('trending')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 ${
              sortBy === 'trending'
                ? 'bg-primary text-white'
                : 'text-textMuted hover:text-text'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Trending</span>
          </button>
          <button
            onClick={() => setSortBy('new')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 ${
              sortBy === 'new'
                ? 'bg-primary text-white'
                : 'text-textMuted hover:text-text'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>New</span>
          </button>
        </div>
      </div>

      {/* Genre Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <GenreChip
              key={genre}
              genre={genre}
              selected={selectedGenre === genre}
              onClick={() => setSelectedGenre(genre)}
            />
          ))}
        </div>
      </div>

      {/* Tracks */}
      <div className="space-y-4">
        {sortedTracks.map((track) => (
          <div
            key={track.id}
            className={`bg-surface border rounded-lg p-4 transition-all hover:border-primary/50 ${
              track.is_featured 
                ? 'border-accent/50 bg-gradient-to-r from-accent/5 to-transparent' 
                : 'border-border'
            }`}
          >
            {/* Featured Badge */}
            {track.is_featured && (
              <div className="flex items-center space-x-2 mb-3">
                <div className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded">
                  FEATURED
                </div>
                <span className="text-xs text-textMuted">2x visibility boost</span>
              </div>
            )}

            {/* Track Info */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg mb-1">{track.title}</h3>
                <div className="flex items-center space-x-3 text-sm text-textMuted">
                  <div className="flex items-center space-x-1">
                    <User className="w-3 h-3" />
                    <span>{track.artist}</span>
                  </div>
                  <GenreChip genre={track.genre} small />
                  <span>{track.created_at}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-4 text-sm text-textMuted">
                <div className="flex items-center space-x-1">
                  <Play className="w-3 h-3" />
                  <span>{track.play_count}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Heart className="w-3 h-3" />
                  <span>{track.upvote_count}</span>
                </div>
              </div>
            </div>

            {/* Audio Player */}
            <div className="mb-4">
              <AudioPlayer
                audioUrl={track.audio_url}
                title={track.title}
                compact
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleUpvote(track.id)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition-all ${
                    track.user_has_upvoted
                      ? 'bg-accent/20 text-accent'
                      : 'text-textMuted hover:text-text hover:bg-bg'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${track.user_has_upvoted ? 'fill-current' : ''}`} />
                  <span className="text-sm font-medium">{track.upvote_count}</span>
                </button>

                <button className="flex items-center space-x-2 text-textMuted hover:text-text transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm">Share</span>
                </button>
              </div>

              <div className="text-xs text-textMuted">
                {track.play_count} plays
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <button className="px-6 py-3 bg-surface border border-border hover:border-primary/50 text-text rounded-lg font-medium transition-colors">
          Load More Tracks
        </button>
      </div>
    </div>
  );
}