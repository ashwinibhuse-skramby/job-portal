// src/pages/Placements.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EligibilityModal from "../components/EligibilityModal";
import VideoCarousel from "../components/VideoCarousel";
import api from "../utils/api";

export default function Placements() {
  const [open, setOpen] = useState(false);
  const [recentJobs, setRecentJobs] = useState([]);
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  /* ---------------------------------------
        LOAD RECENT JOBS
  ---------------------------------------- */
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/jobs?limit=4");
        setRecentJobs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  /* ---------------------------------------
        LOAD VIDEOS
  ---------------------------------------- */
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/videos");
        setVideos(res.data);
      } catch (err) {
        console.error("Failed to load videos", err);
      }
    };
    load();
  }, []);

  /* ---------------------------------------
        SPLIT VIDEOS INTO 2 CAROUSELS
        Pattern: C1 gets indices 0,2,4...
                 C2 gets indices 1,3,5...
  ---------------------------------------- */
  const carousel1 = videos.filter((_, idx) => idx % 2 === 0);
  const carousel2 = videos.filter((_, idx) => idx % 2 !== 0);

  return (
    <div className="space-y-12">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-10 rounded-xl shadow-lg">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 items-center">

          {/* LEFT */}
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-snug">
              Start Your Placement Journey with Confidence!
            </h1>

            <p className="mt-3 text-indigo-100 text-lg">
              Insta-check eligibility, explore job opportunities, and get guided support—all in one place.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={() => setOpen(true)}
                className="px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold shadow"
              >
                Check Eligibility
              </button>

              <button
                onClick={() => navigate("/guidance")}
                className="px-6 py-3 bg-blue-700/90 rounded-lg text-white shadow"
              >
                Get Assistance
              </button>

              <button
                onClick={() => navigate("/jobs")}
                className="px-6 py-3 bg-transparent border border-white/40 rounded-lg text-white"
              >
                Explore Jobs
              </button>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-white/10 backdrop-blur p-5 rounded-xl shadow-lg">
            <p className="text-sm leading-relaxed">
              - Personalized job matches based on your profile. <br />
              - Know exactly which exams & roles fit you. <br />
              - Save time and focus on opportunities with higher success chances.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-3">Everything You Need in One Place</h2>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { title: "Career Roadmaps", desc: "Step-by-step guidance for roles.", icon: "🧭" },
            { title: "Job Assistance", desc: "Find jobs matching your profile.", icon: "🤝" },
            { title: "Interview Prep", desc: "Ace HR & technical interviews.", icon: "🎤" }
          ].map((item) => (
            <div key={item.title} className="p-6 bg-white rounded-xl shadow">
              <div className="text-4xl">{item.icon}</div>
              <h3 className="font-semibold mt-3">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOBS + VIDEOS SECTION */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {/* RECENT JOBS */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow space-y-4">
          <h3 className="font-bold text-xl">Recently Posted Jobs</h3>

          {recentJobs.length === 0 && (
            <p className="text-gray-500">No recent jobs found.</p>
          )}

          {recentJobs.map((job) => (
            <div key={job._id} className="p-4 border rounded-lg shadow-sm">
              <h4 className="font-semibold">{job.title}</h4>
              <p className="text-sm text-gray-600">{job.organization}</p>

              <button
                className="mt-2 px-4 py-1 bg-blue-600 text-white rounded"
                onClick={() => navigate(`/jobs/${job._id}`)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* GUIDANCE VIDEOS — 2 CAROUSELS */}
        <div className="p-4 bg-white rounded-lg shadow space-y-6">
          <h4 className="font-semibold text-lg">Guidance Videos</h4>

          {videos.length === 0 && (
            <p className="text-sm text-gray-500">No guidance videos uploaded yet.</p>
          )}

          {carousel1.length > 0 && <VideoCarousel videos={carousel1} />}
          {carousel2.length > 0 && <VideoCarousel videos={carousel2} />}
        </div>

      </section>

      {/* ELIGIBILITY MODAL */}
      <EligibilityModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
