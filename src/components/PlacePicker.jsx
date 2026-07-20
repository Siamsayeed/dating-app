import { useState } from "react";

export default function PlacePicker({ onNext }) {
  const places = [
    "☕ Cozy Coffee Shop",
    "🌳 Beautiful Park Walk",
    "🍽️ Romantic Dinner",
    "🎬 Movie Night",
  ];

  const [selectedPlace, setSelectedPlace] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <div className="text-6xl mb-4">
          📍
        </div>

        <h1 className="text-3xl font-bold text-pink-600">
          Choose a Place
        </h1>

        <p className="text-gray-500 mt-3">
          Pick our first date place ❤️
        </p>

        <div className="mt-6 space-y-3">
          {places.map((place) => (
            <button
              key={place}
              onClick={() => setSelectedPlace(place)}
              className={`w-full py-3 rounded-xl text-lg font-semibold border-2 transition
              ${
                selectedPlace === place
                  ? "bg-pink-600 text-white border-pink-600"
                  : "border-pink-300 hover:bg-pink-100"
              }`}
            >
              {place}
            </button>
          ))}
        </div>

        <button
          disabled={!selectedPlace}
          onClick={() => onNext(selectedPlace)}
          className="mt-6 w-full bg-pink-600 text-white py-3 rounded-xl font-bold text-lg disabled:opacity-50"
        >
          Continue →
        </button>

      </div>

    </div>
  );
}