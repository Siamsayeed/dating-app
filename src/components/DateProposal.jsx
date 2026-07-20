import { useState } from "react";

export default function DateProposal({ onYes }) {
  const messages = [
    "না 😅",
    "ধরতে পারলে চাপো 😜",
    "এত সহজ না 😂",
    "আবার চেষ্টা করো 🤭",
    "প্লিজ হ্যাঁ বলো 🥺",
    "ভাবো আরেকবার ❤️"
  ];

  const [text, setText] = useState(messages[0]);
  const [position, setPosition] = useState({
    top: 75,
    left: 60,
  });

  const moveButton = () => {
    setPosition({
      top: Math.floor(Math.random() * 70) + 10,
      left: Math.floor(Math.random() * 70) + 10,
    });

    setText(messages[Math.floor(Math.random() * messages.length)]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-red-500 flex items-center justify-center relative overflow-hidden">

      <div className="bg-white rounded-3xl shadow-2xl p-8 text-center w-11/12 max-w-md">

        <div className="text-7xl animate-pulse">
          ❤️
        </div>

        <h1 className="text-3xl font-bold text-pink-600 mt-4">
          তুমি কি আমার সাথে ডেটে যাবে?
        </h1>

        <p className="text-gray-500 mt-3">
          একটা উত্তরই যথেষ্ট... 😊
        </p>

        <button
          onClick={onYes}
          className="mt-8 bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-xl font-bold text-xl"
        >
          💖 হ্যাঁ
        </button>
      </div>

      <button
        onMouseEnter={moveButton}
        onTouchStart={moveButton}
        style={{
          position: "absolute",
          top: position.top + "%",
          left: position.left + "%",
        }}
        className="bg-gray-800 text-white px-6 py-3 rounded-xl transition-all duration-300"
      >
        {text}
      </button>

    </div>
  );
}
