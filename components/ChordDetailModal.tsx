"use client";

import { useState } from "react";
import { Chord } from "@/types/chords";

interface ChordDetailModalProps {
  chord: Chord | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ChordDetailModal({
  chord,
  isOpen,
  onClose,
}: ChordDetailModalProps) {
  if (!isOpen || !chord) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-blue-600 mb-2">
                {chord.name.eng}
              </h2>
              <p className="text-xl text-gray-600">{chord.name.spa}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>

          {/* Chord Diagram */}
          {chord.images?.pos1 && (
            <div className="mb-6 text-center">
              <h3 className="text-lg font-semibold mb-3">Chord Diagram</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <img
                  src={chord.images.pos1}
                  alt={`${chord.name.eng} chord diagram`}
                  className="max-w-full h-48 object-contain mx-auto"
                />
              </div>
            </div>
          )}

          {/* Chord Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Basic Information
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Root Note:</span>
                  <span className="font-semibold">
                    {chord.note.name.eng} ({chord.note.name.spa})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Note Type:</span>
                  <span className="font-semibold capitalize">
                    {chord.note.type}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Chord Type:</span>
                  <span className="font-semibold">
                    {chord.type.name.eng} ({chord.type.name.spa})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Description:</span>
                  <span className="font-semibold text-right max-w-48">
                    {chord.type.description.eng}
                  </span>
                </div>
              </div>
            </div>

            {/* Musical Theory */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Musical Theory
              </h3>
              <div className="space-y-2">
                <div>
                  <span className="text-gray-600 block mb-1">Intervals:</span>
                  <div className="flex flex-wrap gap-1">
                    {chord.type.intervals.map((interval, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-semibold"
                      >
                        {interval}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600 block mb-1">
                    Notes in Chord:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {chord.notes.map((note, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm font-semibold"
                      >
                        {note.name.eng}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Spanish Translation */}
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">
              Spanish Translation
            </h3>
            <div className="space-y-1 text-sm">
              <p>
                <strong>Chord Name:</strong> {chord.name.spa}
              </p>
              <p>
                <strong>Chord Type:</strong> {chord.type.name.spa}
              </p>
              <p>
                <strong>Description:</strong> {chord.type.description.spa}
              </p>
              <p>
                <strong>Notes:</strong>{" "}
                {chord.notes.map((n) => n.name.spa).join(", ")}
              </p>
            </div>
          </div>

          {/* Practice Tips */}
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              💡 Practice Tips
            </h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>
                • Practice the chord shape slowly and focus on clean finger
                placement
              </li>
              <li>• Make sure all strings ring clearly without buzzing</li>
              <li>
                • Try playing the chord in different positions on the fretboard
              </li>
              <li>• Practice transitioning to and from this chord</li>
              <li>
                • Use a metronome to practice chord changes at different tempos
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
