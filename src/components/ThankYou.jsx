export default function ThankYou({ onNext }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6 relative overflow-hidden">

      <div className="absolute text-5xl top-10 left-10 animate-bounce">
        ❤️
      </div>

      <div className="absolute text-4xl bottom-20 right-10 animate-pulse">
        💖
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <div className="text-8xl mb-5">
          💕
        </div>

        <h1 className="text-4xl font-bold text-pink-600">
          Thank You!
        </h1>

        <p className="text-gray-600 text-lg mt-5">
          Your date plan has been received ❤️
        </p>

        <p className="text-gray-500 mt-3">
          I am really happy and excited
          <br />
          for this special moment. 🌹
        </p>

        <div className="mt-6 bg-pink-100 rounded-2xl p-4">
          <p className="font-semibold text-pink-600">
            Can't wait to see you ✨
          </p>
        </div>

        <button
          onClick={onNext}
          className="mt-8 w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl font-bold text-lg transition"
        >
          Start Again ❤️
        </button>

      </div>

    </div>
  );
}