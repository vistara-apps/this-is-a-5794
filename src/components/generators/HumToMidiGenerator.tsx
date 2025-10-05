import React, { useState, useRef } from 'react';
import { Mic, MicOff, Download, Play, Pause } from 'lucide-react';
import { GeneratorCard } from '../GeneratorCard';

export function HumToMidiGenerator() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [midiGenerated, setMidiGenerated] = useState(false);
  const [selectedKey, setSelectedKey] = useState('C major');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const keys = ['C major', 'C minor', 'G major', 'F major', 'A minor', 'D minor', 'E minor'];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
        
        // Simulate MIDI generation
        setTimeout(() => {
          setMidiGenerated(true);
        }, 2000);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access to record your melody.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const downloadMidi = () => {
    // In a real app, this would download the generated MIDI file
    const link = document.createElement('a');
    link.href = '/demo-midi/melody.mid';
    link.download = 'melody.mid';
    link.click();
  };

  return (
    <GeneratorCard
      title="Hum-to-MIDI Converter"
      description="Record vocal melodies and convert them to MIDI notes"
      icon={Mic}
    >
      <div className="space-y-6">
        {/* Recording Interface */}
        <div className="text-center">
          <div className={`w-24 h-24 mx-auto rounded-full border-4 transition-all ${
            isRecording 
              ? 'border-red-500 bg-red-500/20 animate-pulse' 
              : 'border-primary bg-primary/20'
          } flex items-center justify-center mb-4`}>
            {isRecording ? (
              <MicOff className="w-10 h-10 text-red-500" />
            ) : (
              <Mic className="w-10 h-10 text-primary" />
            )}
          </div>
          
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`px-8 py-3 rounded-lg font-semibold transition-all ${
              isRecording
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-primary hover:bg-primary/90 text-white hover:shadow-glow'
            }`}
          >
            {isRecording ? 'Stop Recording' : 'Start Recording'}
          </button>
          
          <p className="text-sm text-textMuted mt-2">
            {isRecording ? 'Recording your melody...' : 'Click to record a 5-30 second melody'}
          </p>
        </div>

        {/* Key Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Target Key/Scale</label>
          <select
            value={selectedKey}
            onChange={(e) => setSelectedKey(e.target.value)}
            className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary"
          >
            {keys.map(key => (
              <option key={key} value={key}>{key}</option>
            ))}
          </select>
        </div>

        {/* Audio Playback */}
        {audioURL && (
          <div className="bg-bg rounded-lg p-4 border border-border">
            <h3 className="text-sm font-medium mb-3">Your Recording</h3>
            <audio controls className="w-full" src={audioURL} />
          </div>
        )}

        {/* MIDI Result */}
        {midiGenerated && (
          <div className="bg-success/10 border border-success/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-success">MIDI Generated!</h3>
              <button
                onClick={downloadMidi}
                className="px-4 py-2 bg-success hover:bg-success/90 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Download MIDI</span>
              </button>
            </div>
            <p className="text-sm text-textMuted">
              Your melody has been converted to MIDI in {selectedKey}. Open in your DAW to build around it!
            </p>
            
            {/* Piano Roll Visualization (simplified) */}
            <div className="mt-4 bg-bg rounded border border-border p-3">
              <div className="text-xs text-textMuted mb-2">Piano Roll Preview:</div>
              <div className="flex space-x-1 h-8">
                {[1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0].map((note, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm ${
                      note ? 'bg-primary' : 'bg-border'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="bg-surface rounded-lg p-4 border border-border">
          <h3 className="text-sm font-medium mb-2">Recording Tips</h3>
          <ul className="text-sm text-textMuted space-y-1">
            <li>• Hum clearly and steadily</li>
            <li>• Keep recordings between 5-30 seconds</li>
            <li>• Avoid background noise</li>
            <li>• Single melodies work best (no harmonies)</li>
          </ul>
        </div>
      </div>
    </GeneratorCard>
  );
}