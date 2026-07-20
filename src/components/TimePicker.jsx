import { useState } from "react";

export default function TimePicker({ onNext }) {
  const times = [
    "🌅 10:00 AM",
    "☀️ 2:00 PM",
    "🌇 6:00 PM",
    "🌙 8:00 PM",
  ];

  const [selectedTime, setSelectedTime] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <div className="text-6xl mb-4">
          🕒
        </div>

        <h1 className="text-3xl font-bold text-pink-600">
          Choose a Time
        </h1>

        <p className="text-gray-500 mt-3">
          Pick the perfect time ❤️
        </p>

        <div className="mt-6 space-y-3">
          {times.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`w-full py-3 rounded-xl text-lg font-semibold border-2 transition
              ${
                selectedTime === time
                  ? "bg-pink-600 text-white border-pink-600"
                  : "border-pink-300 hover:bg-pink-100"
              }`}
            >
              {time}
            </button>
          ))}
        </div>

        <button
          disabled={!selectedTime}
          onClick={() => onNext(selectedTime)}
          className="mt-6 w-full bg-pink-600 text-white py-3 rounded-xl font-bold text-lg disabled:opacity-50"
        >
          Continue →
        </button>

      </div>

    </div>
  );
}