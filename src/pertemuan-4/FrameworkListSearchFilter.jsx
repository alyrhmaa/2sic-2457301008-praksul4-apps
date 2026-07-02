import { useState } from "react";
import frameworkData from "./framework.json";

export default function FrameworkListSearchFilter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const tags = [
    ...new Set(
      frameworkData.flatMap((item) => item.tags)
    ),
  ];

  const filtered = frameworkData.filter((item) => {
    const cocokNama =
      item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const cocokTag =
      selectedTag === ""
        ? true
        : item.tags.includes(selectedTag);

    return cocokNama && cocokTag;
  });

  return (
    <div className="bg-white p-8 rounded-3xl shadow-md mb-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        🔍 Search & Filter
      </h2>

      <p className="text-gray-500 mb-6">
        Materi: useState, Search, Filter, Best Practice State
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <input
          type="text"
          placeholder="Cari framework..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="p-4 rounded-2xl border border-pink-200 bg-pink-50 outline-none"
        />

        <select
          value={selectedTag}
          onChange={(e) =>
            setSelectedTag(e.target.value)
          }
          className="p-4 rounded-2xl border border-purple-200 bg-purple-50 outline-none"
        >
          <option value="">
            Semua Tag
          </option>

          {tags.map((tag) => (
            <option
              key={tag}
              value={tag}
            >
              {tag}
            </option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-br from-pink-50 to-blue-50 p-5 rounded-2xl shadow-sm"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {item.name}
            </h3>

            <p className="text-gray-600 mb-3">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}