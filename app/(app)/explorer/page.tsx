import { Suspense } from "react";
import { getAllChords, getAllNotes, getAllChordTypes } from "@/lib/server-chords-api";
import ChordExplorerClient from "@/components/ChordExplorerClient";
import LoadingSpinner from "@/components/LoadingSpinner";

export const metadata = {
  title: "Chord Explorer - Chord Studio",
  description: "Browse and discover musical chords with detailed information and diagrams",
};

export default async function ExplorerPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🎵 Chord Explorer
        </h1>
        <p className="text-gray-600">Discover and explore musical chords</p>
      </div>

      {/* Server-side data loading */}
      <Suspense fallback={<LoadingSpinner />}>
        <ChordExplorerWrapper />
      </Suspense>
    </div>
  );
}

async function ChordExplorerWrapper() {
  try {
    const [chordsData, notes, chordTypes] = await Promise.all([
      getAllChords(),
      getAllNotes(),
      getAllChordTypes(),
    ]);

    return (
      <ChordExplorerClient
        initialChords={chordsData.data}
        notes={notes}
        chordTypes={chordTypes}
        totalCount={chordsData.count}
      />
    );
  } catch (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-red-800 mb-2">
          Failed to load chord data
        </h3>
        <p className="text-red-600">
          There was an error loading the chord information. Please try again later.
        </p>
      </div>
    );
  }
}
