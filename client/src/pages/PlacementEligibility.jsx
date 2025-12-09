// src/pages/PlacementEligibility.jsx
import { useState } from "react";
import api from "../utils/api";

export default function PlacementEligibility({ onResult }) {
  const [form, setForm] = useState({
    age: "",
    ssc: "",
    hsc: "",
    graduationScore: "",
    experience: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const checkEligibility = async () => {
    setLoading(true);
    try {
      const res = await api.post("/jobs/filter", form);
      onResult(res.data); // send results back to modal
    } catch (err) {
      console.error(err);
      alert("Failed to check eligibility.");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-3">
      <input
        type="number"
        placeholder="Your Age"
        className="w-full border p-2 rounded"
        value={form.age}
        onChange={(e) => handleChange("age", e.target.value)}
      />

      <input
        type="number"
        placeholder="SSC %"
        className="w-full border p-2 rounded"
        value={form.ssc}
        onChange={(e) => handleChange("ssc", e.target.value)}
      />

      <input
        type="number"
        placeholder="HSC %"
        className="w-full border p-2 rounded"
        value={form.hsc}
        onChange={(e) => handleChange("hsc", e.target.value)}
      />

      <input
        type="number"
        placeholder="Graduation %"
        className="w-full border p-2 rounded"
        value={form.graduationScore}
        onChange={(e) => handleChange("graduationScore", e.target.value)}
      />

      <input
        type="number"
        placeholder="Experience (Years)"
        className="w-full border p-2 rounded"
        value={form.experience}
        onChange={(e) => handleChange("experience", e.target.value)}
      />

      <button
        className="w-full mt-3 bg-blue-600 text-white py-2 rounded"
        onClick={checkEligibility}
        disabled={loading}
      >
        {loading ? "Checking..." : "Check Eligibility"}
      </button>
    </div>
  );
}
