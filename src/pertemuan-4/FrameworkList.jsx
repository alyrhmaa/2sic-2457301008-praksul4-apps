import frameworkData from "./framework.json";

export default function FrameworkList() {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-md mb-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        🚀 JSON Data List & Map()
      </h2>

      <p className="text-gray-500 mb-8">
        Materi yang diterapkan: Import JSON, map(), Nested Object, Nested Array.
      </p>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        {frameworkData.map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <div className="text-5xl mb-4">
              {item.name === "React"
                ? ""
                : item.name === "Vue"
                ? ""
                : ""}
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {item.name}
            </h3>

            <p className="text-gray-600 mb-5 min-h-[60px]">
              {item.description}
            </p>

            <div className="bg-white rounded-2xl p-4 mb-4">
              <p className="text-sm text-gray-500">
                Developer
              </p>

              <p className="font-semibold text-gray-700">
                {item.details.developer}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 mb-5">
              <p className="text-sm text-gray-500">
                Official Website
              </p>

              <p className="font-semibold text-blue-500 break-all">
                {item.details.officialWebsite}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm"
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