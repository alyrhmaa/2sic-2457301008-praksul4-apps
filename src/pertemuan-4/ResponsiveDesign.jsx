export default function ResponsiveDesign() {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-md">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        📱 Responsive Design
      </h2>

      <p className="text-gray-500 mb-8">
        Demonstrasi Responsive Grid Layout dan Responsive Text.
      </p>

      <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl p-6 mb-8">
        <h3 className="text-xl md:text-2xl lg:text-4xl font-bold text-gray-700">
          Ukuran Teks Akan Berubah Sesuai Layar
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          "📱 Mobile",
          "📟 Tablet",
          "💻 Laptop",
          "🖥️ Desktop",
        ].map((item) => (
          <div
            key={item}
            className="bg-gradient-to-br from-pink-50 to-blue-50 p-6 rounded-3xl text-center shadow-sm"
          >
            <h3 className="font-bold text-lg text-gray-800">
              {item}
            </h3>

            <p className="text-gray-500 mt-2">
              Layout otomatis menyesuaikan ukuran layar.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}