import { useState } from "react";

export default function Proposal({ onYes }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const moveNoButton = () => {
    setPos({
      x: Math.floor(Math.random() * 180) - 90,
      y: Math.floor(Math.random() * 120) - 60,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <div className="text-6xl mb-4">🌹</div>

        <h1 className="text-3xl font-bold text-pink-600">
          Will You Go
        </h1>

        <h2 className="text-3xl font-bold">
          on a Date
        </h2>

        <h2 className="text-3xl font-bold mb-8">
          with Me?
        </h2>

        <div className="relative flex justify-center gap-4">

          <button
            onClick={onYes}
            className="w-32 py-3 rounded-xl bg-pink-600 text-white font-bold text-lg"
          >
            Yes
          </button>

          <button
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            style={{
              transform: `translate(${pos.x}px, ${pos.y}px)`,
            }}
            className="w-32 py-3 rounded-xl bg-gray-700 text-white font-bold text-lg transition-all duration-300"
          >
            No
          </button>

        </div>

      </div>
    </div>
  );
}