import { Suspense } from "react";
import { getAllChords } from "@/lib/server-chords-api";
import ChordPracticeGameClient from "@/components/ChordPracticeGameClient";
import LoadingSpinner from "@/components/LoadingSpinner";

export const metadata = {
  title: "Chord Practice Game - Chord Studio",
  description: "Test your chord knowledge with our interactive practice game",
};

export default async function PracticePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🎮 Chord Practice Game
        </h1>
        <p className="text-gray-600">
          Test your chord knowledge! You'll see chord diagrams and need to
          identify the chord name.
        </p>
      </div>

      {/* Server-side data loading */}
      <Suspense fallback={<LoadingSpinner />}>
        <PracticeGameWrapper />
      </Suspense>
    </div>
  );
}

async function PracticeGameWrapper() {
  try {
    const chordsData = await getAllChords();

    return (
      <ChordPracticeGameClient initialChords={chordsData.data} />
    );
  } catch (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-red-800 mb-2">
          Failed to load game data
        </h3>
        <p className="text-red-600">
          There was an error loading the chord information for the game. Please try again later.
        </p>
      </div>
    );
  }
}
