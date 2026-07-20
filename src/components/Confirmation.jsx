export default function Confirmation({ date, time, place, onNext }) {

  const sendWhatsApp = () => {
    const message =
`❤️ New Date Plan

📅 Date: ${date}
🕒 Time: ${time}
📍 Place: ${place}

Thank you ❤️`;

    const url = `https://wa.me/8801813026682?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <div className="text-7xl mb-4">
          🎊
        </div>

        <h1 className="text-3xl font-bold text-pink-600">
          Your Date is Confirmed!
        </h1>

        <div className="mt-6 bg-pink-100 rounded-xl p-4 text-left">

          <p className="font-semibold">
            📅 Date: {date}
          </p>

          <p className="font-semibold mt-2">
            🕒 Time: {time}
          </p>

          <p className="font-semibold mt-2">
            📍 Place: {place}
          </p>

        </div>

        <button
          onClick={sendWhatsApp}
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-bold text-lg"
        >
          📲 Send My Answer
        </button>


        <button
          onClick={onNext}
          className="mt-4 w-full bg-pink-600 text-white py-3 rounded-xl font-bold text-lg"
        >
          Continue ❤️
        </button>

      </div>

    </div>
  );
}