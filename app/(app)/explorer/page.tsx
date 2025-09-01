import { Suspense } from "react";
import {
  getAllChords,
  getAllNotes,
  getAllChordTypes,
} from "@/lib/server-chords-api";
import LoadingSpinner from "@/components/LoadingSpinner";

export const metadata = {
  title: "Chord Explorer - Chord Studio",
  description:
    "Browse and discover musical chords with detailed information and diagrams",
};

export default async function ExplorerPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🎵 Chord Explorer
        </h1>
        <p className="text-gray-600">Discover and explore musical chordss</p>
        <p className="text-gray-600 font-bold text-2xl p-10">
          Lets implement this
        </p>
      </div>
    </div>
  );
}
