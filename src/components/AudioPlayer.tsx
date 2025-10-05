import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Download, Save, Volume2 } from 'lucide-react';

interface AudioPlayerProps {
  audioUrl: string;
  title: string;
  onDownload?: () => void;
  onSave?: () => void;
  compact?: boolean;
}

export function AudioPlayer({ audioUrl, title, onDownload, onSave, compact = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      setDuration(audio.duration);
      setCurrentTime(audio.currentTime);
    };

    const setAudioTime = () => setCurrentTime(audio.currentTime);

    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', () => setIsPlaying(false));
    };
  }, []);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const time = percent * duration;
    audio.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (compact) {
    return (
      <div className="flex items-center space-x-3 bg-bg rounded-lg p-3 border border-border">
        <button
          onClick={togglePlayPause}
          className="w-10 h-10 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
        </button>
        
        <div className="flex-1">
          <div className="text-sm font-medium truncate">{title}</div>
          <div className="text-xs text-textMuted">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        {onDownload && (
          <button
            onClick={onDownload}
            className="p-2 text-textMuted hover:text-text transition-colors"
          >
            <Download className="w-4 h-4" />
          </button>
        )}

        <audio ref={audioRef} src={audioUrl} />
      </div>
    );
  }

  return (
    <div className="bg-bg rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium truncate">{title}</h3>
        <div className="flex items-center space-x-2">
          {onSave && (
            <button
              onClick={onSave}
              className="p-2 text-textMuted hover:text-text transition-colors"
              title="Save to Library"
            >
              <Save className="w-4 h-4" />
            </button>
          )}
          {onDownload && (
            <button
              onClick={onDownload}
              className="p-2 text-textMuted hover:text-text transition-colors"
              title="Download"
            >
              <Download className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Waveform/Progress Bar */}
      <div
        className="relative h-12 bg-surface rounded cursor-pointer mb-3 overflow-hidden"
        onClick={handleSeek}
      >
        {/* Waveform visualization (simplified) */}
        <div className="absolute inset-0 flex items-center justify-center space-x-1 px-2">
          {Array.from({ length: 60 }, (_, i) => (
            <div
              key={i}
              className={`w-1 bg-border rounded-full transition-all ${
                i < (currentTime / duration) * 60 ? 'bg-primary' : ''
              }`}
              style={{
                height: `${20 + Math.random() * 60}%`,
              }}
            />
          ))}
        </div>
        
        {/* Progress overlay */}
        <div
          className="absolute top-0 left-0 h-full bg-primary/20 transition-all"
          style={{ width: `${(currentTime / duration) * 100}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-4">
        <button
          onClick={togglePlayPause}
          className="w-10 h-10 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
        </button>

        <div className="text-sm text-textMuted">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>

        <div className="flex-1" />

        {/* Volume Control */}
        <div className="flex items-center space-x-2">
          <Volume2 className="w-4 h-4 text-textMuted" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="w-20 h-1 bg-border rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      <audio ref={audioRef} src={audioUrl} />
    </div>
  );
}