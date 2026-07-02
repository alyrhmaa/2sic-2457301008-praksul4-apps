import { useState } from "react";
import Portal from "./Portal";

import FrameworkList from "./pertemuan-4/FrameworkList";
import FrameworkListSearchFilter from "./pertemuan-4/FrameworkListSearchFilter";
import ResponsiveDesign from "./pertemuan-4/ResponsiveDesign";

function Pertemuan4({ setHalaman }) {
  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <button
        onClick={() => setHalaman("portal")}
        className="bg-rose-400 text-white px-5 py-2 rounded-xl mb-6 hover:bg-rose-500 transition"
      >
        ← Kembali ke Portal
      </button>

      {/* Header */}
      <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 p-8 rounded-3xl shadow-md mb-8">
        <h1 className="text-5xl font-bold text-gray-800 mb-3">
          Pertemuan 4
        </h1>

        <p className="text-gray-700 text-lg">
          Implementasi seluruh materi Pertemuan 4 sesuai modul praktikum.
        </p>
      </div>

      {/* Statistik */}
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <div className="bg-pink-100 text-pink-700 p-6 rounded-3xl shadow-sm">
          <h3 className="text-4xl font-bold">3</h3>
          <p>Framework</p>
        </div>

        <div className="bg-purple-100 text-purple-700 p-6 rounded-3xl shadow-sm">
          <h3 className="text-4xl font-bold">9</h3>
          <p>Materi Dipelajari</p>
        </div>

        <div className="bg-blue-100 text-blue-700 p-6 rounded-3xl shadow-sm">
          <h3 className="text-4xl font-bold">100%</h3>
          <p>Implementasi Modul</p>
        </div>
      </div>

      {/* Materi */}
      <div className="bg-white p-6 rounded-3xl shadow-md mb-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          📚 Materi yang Dibahas
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "JSON Data List",
            "map()",
            "Nested Object",
            "Nested Array",
            "Search",
            "Filter",
            "useState",
            "Best Practice State",
            "Responsive Design",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-pink-100 to-purple-100 text-gray-700 p-4 rounded-2xl shadow-sm text-center font-semibold hover:scale-105 transition"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <FrameworkList />

      <FrameworkListSearchFilter />

      <ResponsiveDesign />

      {/* Footer */}
      <div className="mt-10 text-center text-gray-500">
        <hr className="mb-4" />

        <p className="font-medium">
          Praktikum Susulan React - Pertemuan 4
        </p>

        <p>2457301008 | Sistem Informasi</p>
      </div>
    </div>
  );
}

export default function App() {
  const [halaman, setHalaman] = useState("portal");

  return (
    <>
      {halaman === "portal" && (
        <Portal setHalaman={setHalaman} />
      )}

      {halaman === "pertemuan4" && (
        <Pertemuan4 setHalaman={setHalaman} />
      )}
    </>
  );
}