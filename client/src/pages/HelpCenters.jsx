import { useState, useEffect } from "react";
import api from "../utils/api"; // axios instance

export default function HelpCenters() {
  const districts = [
    "All",
    "Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana",
    "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna",
    "Kolhapur", "Latur", "Mumbai", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar",
    "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri",
    "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"
  ];

  const [centers, setCenters] = useState([]);        // DATA FROM BACKEND
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("All");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Load Centers from API
  useEffect(() => {
    api.get("/centers").then((res) => {
      setCenters(res.data);
    });
  }, []);

  // Suggestion logic
  const suggestions = centers
    .filter((center) => {
      const s = search.toLowerCase();
      return (
        center.name.toLowerCase().includes(s) ||
        center.address.toLowerCase().includes(s) ||
        center.district.toLowerCase().includes(s)
      );
    })
    .slice(0, 5);

  // Final filtered list
  const filteredCenters = centers.filter((center) => {
    const matchesDistrict = district === "All" ? true : center.district === district;

    const s = search.toLowerCase();
    const matchesSearch =
      center.name.toLowerCase().includes(s) ||
      center.address.toLowerCase().includes(s) ||
      center.district.toLowerCase().includes(s);

    return matchesDistrict && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Help Centers in Maharashtra</h1>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 relative">

        {/* Search Bar */}
        <div className="w-full md:w-1/2 relative">
          <input
            type="text"
            placeholder="Search by name, city or address..."
            className="border px-3 py-2 rounded w-full"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSuggestions(true);
            }}
          />

          {/* Auto Suggestion Box */}
          {showSuggestions && search && (
            <ul className="absolute left-0 right-0 bg-white border shadow rounded mt-1 max-h-48 overflow-y-auto z-10">
              {suggestions.length > 0 ? (
                suggestions.map((sug) => (
                  <li
                    key={sug._id}
                    className="p-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSearch(sug.name);
                      setShowSuggestions(false);
                    }}
                  >
                    {sug.name} —
                    <span className="text-gray-600"> {sug.district}</span>
                  </li>
                ))
              ) : (
                <li className="p-2 text-gray-500">No suggestions found</li>
              )}
            </ul>
          )}
        </div>

        {/* District Filter */}
        <select
          className="border px-3 py-2 rounded w-full md:w-auto"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        >
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* List View */}
      <div className="divide-y border rounded bg-white">
        {filteredCenters.length > 0 ? (
          filteredCenters.map((center) => (
            <div key={center._id} className="p-4 flex flex-col gap-1">

              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">{center.name}</h2>
                <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {center.district}
                </span>
              </div>

              <p className="text-gray-700">{center.address}</p>

              <a
                href={`tel:${center.contact}`}
                className="text-blue-600 font-medium mt-1"
              >
                📞 {center.contact}
              </a>

              {center.mapLink && (
                <a
                  href={center.mapLink}
                  target="_blank"
                  className="text-sm text-blue-600 underline"
                >
                  View on Google Maps →
                </a>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 p-4 text-center">No help centers found.</p>
        )}
      </div>
    </div>
  );
}
