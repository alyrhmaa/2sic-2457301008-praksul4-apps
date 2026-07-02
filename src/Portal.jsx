export default function Portal({ setHalaman }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-3">
          Praktikum Susulan React
        </h1>

        <p className="text-center text-gray-600 mb-10">
          2SIC - 2457301008
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            onClick={() => setHalaman("pertemuan4")}
            className="bg-white rounded-3xl p-8 shadow-md cursor-pointer hover:-translate-y-2 hover:shadow-xl transition duration-300"
          >
            <div className="text-5xl mb-4">📚</div>

            <h2 className="text-2xl font-bold mb-3 text-gray-800">
              Pertemuan 4
            </h2>

            <p className="text-gray-600 mb-4">
              JSON Data List, Search Filter,
              useState, Responsive Design
            </p>

            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm">
              Buka Materi
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}