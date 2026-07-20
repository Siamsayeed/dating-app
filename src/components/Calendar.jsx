import { useState } from "react";

export default function Calendar({ onNext }) {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <div className="text-6xl mb-4">
          📅
        </div>

        <h1 className="text-3xl font-bold text-pink-600">
          Choose Our Date
        </h1>

        <p className="text-gray-500 mt-3">
          Pick a special day ❤️
        </p>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="mt-6 w-full border-2 border-pink-300 rounded-xl p-3 text-lg"
        />

        <button
          disabled={!selectedDate}
          onClick={() => onNext(selectedDate)}
          className="mt-6 w-full bg-pink-600 text-white py-3 rounded-xl font-bold text-lg disabled:opacity-50"
        >
          Continue →
        </button>

      </div>

    </div>
  );
}