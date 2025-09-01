"use client";

import { useState, useEffect } from "react";
import { Chord } from "@/types/chords";
import { ChordsAPI } from "@/lib/chords-api";

interface ProgressionChord {
  chord: Chord;
  duration: number; // in beats
}

const COMMON_PROGRESSIONS = [
  {
    name: "I-V-vi-IV (Pop)",
    pattern: ["c_major", "g_major", "a_minor", "f_major"],
  },
  { name: "ii-V-I (Jazz)", pattern: ["d_minor", "g_major", "c_major"] },
  {
    name: "vi-IV-I-V (Pop)",
    pattern: ["a_minor", "f_major", "c_major", "g_major"],
  },
  {
    name: "I-vi-IV-V (Classic)",
    pattern: ["c_major", "a_minor", "f_major", "g_major"],
  },
];

export default function ChordProgressionBuilder() {
  const [chords, setChords] = useState<Chord[]>([]);
  const [progression, setProgression] = useState<ProgressionChord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [tempo, setTempo] = useState(120);

  useEffect(() => {
    const loadChords = async () => {
      try {
        const response = await ChordsAPI.getAllChords();
        setChords(response.data);
      } catch (error) {
        console.error("Failed to load chords:", error);
      } finally {
        setLoading(false);
      }
    };

    loadChords();
  }, []);

  const addChord = (chord: Chord) => {
    setProgression((prev) => [...prev, { chord, duration: 4 }]);
  };

  const removeChord = (index: number) => {
    setProgression((prev) => prev.filter((_, i) => i !== index));
  };

  const updateDuration = (index: number, duration: number) => {
    setProgression((prev) =>
      prev.map((item, i) => (i === index ? { ...item, duration } : item))
    );
  };

  const loadCommonProgression = async (pattern: string[]) => {
    try {
      const progressionChords: ProgressionChord[] = [];
      for (const chordId of pattern) {
        const chord = await ChordsAPI.getChordById(chordId);
        progressionChords.push({ chord, duration: 4 });
      }
      setProgression(progressionChords);
    } catch (error) {
      console.error("Failed to load progression:", error);
    }
  };

  const clearProgression = () => {
    setProgression([]);
    setIsPlaying(false);
    setCurrentBeat(0);
  };

  const playProgression = () => {
    if (progression.length === 0) return;

    setIsPlaying(true);
    setCurrentBeat(0);

    const totalBeats = progression.reduce(
      (sum, item) => sum + item.duration,
      0
    );
    const beatDuration = (60 / tempo) * 1000; // Convert to milliseconds

    let beat = 0;
    const interval = setInterval(() => {
      setCurrentBeat(beat);
      beat++;

      if (beat >= totalBeats) {
        clearInterval(interval);
        setIsPlaying(false);
        setCurrentBeat(0);
      }
    }, beatDuration);
  };

  const stopProgression = () => {
    setIsPlaying(false);
    setCurrentBeat(0);
  };

  const getCurrentChord = () => {
    let beatCount = 0;
    for (let i = 0; i < progression.length; i++) {
      if (
        currentBeat >= beatCount &&
        currentBeat < beatCount + progression[i].duration
      ) {
        return { chord: progression[i].chord, index: i };
      }
      beatCount += progression[i].duration;
    }
    return null;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading chords...</span>
      </div>
    );
  }

  const currentChordInfo = getCurrentChord();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          🎼 Chord Progression Builder
        </h2>
        <p className="text-gray-600">Create and play chord progressions</p>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={playProgression}
              disabled={progression.length === 0 || isPlaying}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 transition-colors"
            >
              ▶️ Play
            </button>
            <button
              onClick={stopProgression}
              disabled={!isPlaying}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-gray-400 transition-colors"
            >
              ⏹️ Stop
            </button>
            <button
              onClick={clearProgression}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              🗑️ Clear
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Tempo:</label>
            <input
              type="range"
              min="60"
              max="200"
              value={tempo}
              onChange={(e) => setTempo(Number(e.target.value))}
              className="w-20"
            />
            <span className="text-sm font-mono w-12">{tempo} BPM</span>
          </div>
        </div>

        {/* Common Progressions */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Common Progressions:
          </h3>
          <div className="flex flex-wrap gap-2">
            {COMMON_PROGRESSIONS.map((prog, index) => (
              <button
                key={index}
                onClick={() => loadCommonProgression(prog.pattern)}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md hover:bg-blue-200 transition-colors text-sm"
              >
                {prog.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Current Chord Display */}
      {isPlaying && currentChordInfo && (
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-2">Now Playing</h3>
          <div className="text-4xl font-bold mb-2">
            {currentChordInfo.chord.name.eng}
          </div>
          <div className="text-lg opacity-90">
            {currentChordInfo.chord.name.spa} •{" "}
            {currentChordInfo.chord.type.name.eng}
          </div>
          {currentChordInfo.chord.images?.pos1 && (
            <div className="mt-4 flex justify-center">
              <img
                src={currentChordInfo.chord.images.pos1}
                alt={`${currentChordInfo.chord.name.eng} chord diagram`}
                className="h-32 object-contain bg-white rounded-lg p-2"
              />
            </div>
          )}
        </div>
      )}

      {/* Progression */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">Your Progression</h3>

        {progression.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No chords in progression yet. Add some chords below!
          </div>
        ) : (
          <div className="space-y-3">
            {progression.map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 border rounded-lg transition-all ${
                  isPlaying && currentChordInfo?.index === index
                    ? "border-blue-500 bg-blue-50 shadow-md"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-lg font-bold text-gray-500 w-8">
                  {index + 1}
                </div>

                <div className="flex-1">
                  <div className="font-semibold text-lg text-blue-600">
                    {item.chord.name.eng}
                  </div>
                  <div className="text-sm text-gray-600">
                    {item.chord.name.spa} • {item.chord.type.name.eng}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-sm">Duration:</label>
                  <select
                    value={item.duration}
                    onChange={(e) =>
                      updateDuration(index, Number(e.target.value))
                    }
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                    disabled={isPlaying}
                  >
                    <option value={1}>1 beat</option>
                    <option value={2}>2 beats</option>
                    <option value={4}>4 beats</option>
                    <option value={8}>8 beats</option>
                  </select>
                </div>

                <button
                  onClick={() => removeChord(index)}
                  disabled={isPlaying}
                  className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 disabled:bg-gray-100 disabled:text-gray-400 transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chord Library */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">Add Chords</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {chords.slice(0, 24).map((chord) => (
            <button
              key={chord._id}
              onClick={() => addChord(chord)}
              disabled={isPlaying}
              className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-center"
            >
              <div className="font-semibold text-blue-600 text-sm">
                {chord.name.eng}
              </div>
              <div className="text-xs text-gray-500">{chord.type.name.eng}</div>
            </button>
          ))}
        </div>
        {chords.length > 24 && (
          <div className="text-center mt-4 text-sm text-gray-500">
            Showing first 24 chords. Use the Chord Explorer for more options.
          </div>
        )}
      </div>
    </div>
  );
}
