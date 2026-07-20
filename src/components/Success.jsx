export default function Success({ onNext }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <div className="text-7xl mb-4">🎉</div>

        <h1 className="text-4xl font-bold text-pink-600">
          You Just Made
        </h1>

        <h2 className="text-4xl font-bold mb-4">
          My Day! ❤️
        </h2>

        <p className="text-gray-600 text-lg">
          Thank you for saying <b>"Yes"</b>.
        </p>

        <p className="text-gray-500 mt-2">
          Let's plan our first date together. 🌹
        </p>

        <button
          onClick={onNext}
          className="mt-8 w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl text-lg font-bold"
        >
          📅 Plan Our Date
        </button>

      </div>

    </div>
  );
}