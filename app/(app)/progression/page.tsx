import { Suspense } from "react";
import { getAllChords } from "@/lib/server-chords-api";
import ChordProgressionBuilderClient from "@/components/ChordProgressionBuilderClient";
import LoadingSpinner from "@/components/LoadingSpinner";

export const metadata = {
  title: "Chord Progression Builder - Chord Studio",
  description: "Create and play chord progressions with our interactive builder",
};

export default async function ProgressionPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🎼 Chord Progression Builder
        </h1>
        <p className="text-gray-600">Create and play chord progressions</p>
      </div>

      {/* Server-side data loading */}
      <Suspense fallback={<LoadingSpinner />}>
        <ProgressionBuilderWrapper />
      </Suspense>
    </div>
  );
}

async function ProgressionBuilderWrapper() {
  try {
    const chordsData = await getAllChords();

    return (
      <ChordProgressionBuilderClient initialChords={chordsData.data} />
    );
  } catch (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-red-800 mb-2">
          Failed to load progression data
        </h3>
        <p className="text-red-600">
          There was an error loading the chord information for the progression builder. Please try again later.
        </p>
      </div>
    );
  }
}
