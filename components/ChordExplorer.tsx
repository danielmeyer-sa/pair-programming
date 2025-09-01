"use client";

import { useState, useEffect } from "react";
import { Chord, Note, ChordType } from "@/types/chords";
import { ChordsAPI } from "@/lib/chords-api";

interface ChordExplorerProps {
  onChordSelect?: (chord: Chord) => void;
}

export default function ChordExplorer({ onChordSelect }: ChordExplorerProps) {
  const [chords, setChords] = useState<Chord[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [chordTypes, setChordTypes] = useState<ChordType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNote, setSelectedNote] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [chordsData, notesData, typesData] = await Promise.all([
          ChordsAPI.getAllChords(),
          ChordsAPI.getAllNotes(),
          ChordsAPI.getAllChordTypes(),
        ]);

        setChords(chordsData.data);
        setNotes(notesData);
        setChordTypes(typesData);
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredChords = chords.filter((chord) => {
    const matchesNote = !selectedNote || chord.note._id === selectedNote;
    const matchesType = !selectedType || chord.type._id === selectedType;
    const matchesSearch =
      !searchTerm ||
      chord.name.eng.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chord.name.spa.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesNote && matchesType && matchesSearch;
  });

  const getRandomChord = () => {
    const randomIndex = Math.floor(Math.random() * chords.length);
    return chords[randomIndex];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading chords...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          🎵 Chord Explorer
        </h2>
        <p className="text-gray-600">Discover and explore musical chords</p>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Chords
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Note Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Note
            </label>
            <select
              value={selectedNote}
              onChange={(e) => setSelectedNote(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Notes</option>
              {notes.map((note) => (
                <option key={note._id} value={note._id}>
                  {note.name.eng} ({note.name.spa})
                </option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              {chordTypes.map((type) => (
                <option key={type._id} value={type._id}>
                  {type.name.eng} ({type.name.spa})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => {
              setSelectedNote("");
              setSelectedType("");
              setSearchTerm("");
            }}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
          >
            Clear Filters
          </button>
          <button
            onClick={() => {
              const randomChord = getRandomChord();
              if (randomChord && onChordSelect) {
                onChordSelect(randomChord);
              }
            }}
            className="px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors"
          >
            🎲 Random Chord
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">
            Chords ({filteredChords.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChords.map((chord) => (
            <div
              key={chord._id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onChordSelect?.(chord)}
            >
              <div className="text-center">
                <h4 className="font-bold text-lg text-blue-600 mb-2">
                  {chord.name.eng}
                </h4>
                <p className="text-sm text-gray-600 mb-2">{chord.name.spa}</p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p>
                    <strong>Type:</strong> {chord.type.name.eng}
                  </p>
                  <p>
                    <strong>Notes:</strong>{" "}
                    {chord.notes.map((n) => n.name.eng).join(", ")}
                  </p>
                  <p>
                    <strong>Intervals:</strong>{" "}
                    {chord.type.intervals.join(", ")}
                  </p>
                </div>
                {chord.images?.pos1 && (
                  <div className="mt-3">
                    <img
                      src={chord.images.pos1}
                      alt={`${chord.name.eng} chord diagram`}
                      className="w-full h-24 object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredChords.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No chords found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
