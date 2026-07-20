export default function Welcome({ onContinue }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6">

      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">

        <div className="text-7xl mb-5 animate-pulse">
          ❤️
        </div>

        <h1 className="text-4xl font-bold text-pink-600">
          Every Great Love Story
        </h1>

        <h2 className="text-2xl font-semibold text-gray-700 mt-2">
          Begins with One "Yes"
        </h2>

        <p className="text-gray-500 mt-5">
          A tiny question...
          <br />
          but it might become the beginning
          <br />
          of something unforgettable.
        </p>

        <button
          onClick={onContinue}
          className="mt-8 w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl font-bold text-lg transition"
        >
          ✨ Continue
        </button>

      </div>

    </div>
  );
}
