import React, { useState } from 'react';
import { Music2, Upload, Download, Volume2 } from 'lucide-react';
import { GeneratorCard } from '../GeneratorCard';
import { AudioPlayer } from '../AudioPlayer';

export function MasteringGenerator() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedGenre, setSelectedGenre] = useState('lofi hip hop');
  const [isProcessing, setIsProcessing] = useState(false);
  const [masteredUrl, setMasteredUrl] = useState<string | null>(null);

  const genres = [
    'lofi hip hop',
    'EDM',
    'indie rock',
    'trap',
    'house',
    'ambient',
    'jazz',
    'pop',
    'metal',
    'classical'
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type.includes('audio') || file.name.endsWith('.wav') || file.name.endsWith('.mp3'))) {
      setSelectedFile(file);
      setMasteredUrl(null);
    } else {
      alert('Please select a valid audio file (MP3 or WAV)');
    }
  };

  const handleMaster = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);

    // Simulate AI mastering process
    setTimeout(() => {
      setMasteredUrl('/demo-audio/mastered-track.mp3');
      setIsProcessing(false);
    }, 5000);
  };

  return (
    <GeneratorCard
      title="One-Click AI Mastering"
      description="Upload raw audio and get radio-ready masters in 60 seconds"
      icon={Music2}
    >
      <div className="space-y-6">
        {/* File Upload */}
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
          <input
            type="file"
            accept="audio/*,.wav,.mp3"
            onChange={handleFileUpload}
            className="hidden"
            id="audio-upload"
          />
          <label htmlFor="audio-upload" className="cursor-pointer">
            <Upload className="w-12 h-12 text-textMuted mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">
              {selectedFile ? selectedFile.name : 'Upload your raw audio'}
            </p>
            <p className="text-sm text-textMuted">
              Supports MP3, WAV up to 50MB
            </p>
          </label>
        </div>

        {/* Genre Selection */}
        {selectedFile && (
          <div>
            <label className="block text-sm font-medium mb-2">Mastering Style</label>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
            <p className="text-xs text-textMuted mt-1">
              Each style applies genre-specific EQ, compression, and loudness targeting
            </p>
          </div>
        )}

        {/* Processing Status */}
        {selectedFile && (
          <div className="space-y-4">
            <button
              onClick={handleMaster}
              disabled={isProcessing}
              className="w-full px-6 py-4 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all hover:shadow-glow flex items-center justify-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Mastering audio...</span>
                </>
              ) : (
                <>
                  <Music2 className="w-5 h-5" />
                  <span>Master Track ($0.25)</span>
                </>
              )}
            </button>

            {isProcessing && (
              <div className="bg-surface rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Processing</span>
                  <span className="text-sm text-textMuted">~60 seconds</span>
                </div>
                <div className="w-full bg-bg rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full animate-pulse" style={{width: '60%'}} />
                </div>
                <div className="text-xs text-textMuted mt-2">
                  Applying {selectedGenre} preset • EQ • Compression • Limiting
                </div>
              </div>
            )}
          </div>
        )}

        {/* Mastered Result */}
        {masteredUrl && (
          <div className="bg-success/10 border border-success/30 rounded-lg p-4">
            <h3 className="text-sm font-medium text-success mb-3">Mastering Complete!</h3>
            <AudioPlayer
              audioUrl={masteredUrl}
              title={`${selectedFile?.name} (Mastered)`}
              onDownload={() => console.log('Download mastered')}
            />
            
            {/* Before/After Comparison */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-bg rounded p-3">
                <div className="text-textMuted mb-1">Before</div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Peak:</span>
                    <span>-3.2 dB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>RMS:</span>
                    <span>-18.5 dB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>LUFS:</span>
                    <span>-23.1</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-bg rounded p-3">
                <div className="text-success mb-1">After</div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Peak:</span>
                    <span>-0.1 dB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>RMS:</span>
                    <span>-12.3 dB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>LUFS:</span>
                    <span>-14.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="bg-surface rounded-lg p-4 border border-border">
          <h3 className="text-sm font-medium mb-2">What's included</h3>
          <ul className="text-sm text-textMuted space-y-1">
            <li>• Professional EQ and frequency balancing</li>
            <li>• Multi-band compression and limiting</li>
            <li>• Stereo widening and imaging</li>
            <li>• -14 LUFS loudness normalization</li>
            <li>• Ready for streaming platforms</li>
          </ul>
        </div>
      </div>
    </GeneratorCard>
  );
}