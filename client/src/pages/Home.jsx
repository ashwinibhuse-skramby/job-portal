// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";
import AgeCalculatorModal from "../components/AgeCalculatorModal";
import PosterCarousel from "../components/posters/PosterCarousel";

import {
  BriefcaseIcon,
  DocumentArrowDownIcon,
  MapPinIcon
} from "@heroicons/react/24/outline";

export default function Home() {
  const [latestJobs, setLatestJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [openAgeModal, setOpenAgeModal] = useState(false);

  // posters array (since now multiple)
  const [posters, setPosters] = useState([]);
  const [loadingPosters, setLoadingPosters] = useState(true);

  /* ----------------------- Fetch Jobs ----------------------- */
  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const res = await api.get("/jobs?limit=4");
        setLatestJobs(res.data);
      } catch (err) {
        console.error("Error fetching latest jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLatest();
  }, []);

  /* ----------------------- Fetch Notifications ----------------------- */
  useEffect(() => {
    api
      .get("/notifications/active")
      .then((res) => setNotifications(res.data))
      .catch(() => setNotifications([]));
  }, []);

  /* ----------------------- Fetch Posters ----------------------- */
  useEffect(() => {
    const loadPosters = async () => {
      setLoadingPosters(true);
      try {
        const res = await api.get("/posters");
        if (Array.isArray(res.data)) {
          setPosters(res.data);
        }
      } catch (err) {
        console.error("Failed to load posters", err);
        setPosters([]);
      } finally {
        setLoadingPosters(false);
      }
    };
    loadPosters();
  }, []);

  return (
    <div className="space-y-16 px-4 md:px-0">

      {/* -------------------------------------------------- */}
      {/* HERO SECTION */}
      {/* -------------------------------------------------- */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-8 md:p-12 shadow-lg">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            NMK Career & Job Guidance Portal
          </h1>

          <p className="text-base md:text-lg text-blue-100 max-w-2xl mx-auto">
            Get latest government job updates, build your resume, find nearby help centers,
            and start your career journey — faster and smarter.
          </p>

          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <Link
              to="/jobs"
              className="bg-white text-blue-700 px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold shadow hover:bg-blue-50"
            >
              Explore Jobs
            </Link>

            <Link
              to="/resume"
              className="bg-blue-800 px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold shadow hover:bg-blue-900"
            >
              Build Resume
            </Link>

            <button
              onClick={() => setOpenAgeModal(true)}
              className="bg-white/10 backdrop-blur px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold border border-white/30 hover:bg-white/20"
            >
              Calculate Age
            </button>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* NOTIFICATION PANEL (RIGHT BELOW HERO) */}
      {/* -------------------------------------------------- */}
      <section className="w-full">
        <div className="bg-blue-600 text-white py-3 px-6 flex items-center gap-3 shadow-md rounded-xl max-w-5xl mx-auto">
          <span className="animate-pulse text-xl">🔔</span>
          <h3 className="text-lg font-semibold uppercase tracking-wide">
            Latest Notifications
          </h3>
        </div>

        <div className="bg-blue-50 overflow-hidden whitespace-nowrap border-b rounded-b-xl max-w-5xl mx-auto">
          <div className="ticker-text text-blue-800 font-medium text-sm flex items-center gap-10 py-3">
            {notifications.length === 0 ? (
              <span>No notifications right now.</span>
            ) : (
              notifications.map((n) => (
                <span
                  key={n._id}
                  className={
                    n.priority === "high"
                      ? "text-red-600 font-semibold flex items-center gap-1"
                      : ""
                  }
                >
                  {n.priority === "high" ? "🔥" : "📢"} {n.text}
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* MAIN 2-COLUMN LAYOUT */}
      {/* -------------------------------------------------- */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {/* ---------------- LEFT COLUMN ---------------- */}
        <div className="md:col-span-2 space-y-12">

          {/* Feature Highlights */}
          <section className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white rounded-lg p-6 shadow hover:shadow-md transition">
              <BriefcaseIcon className="w-12 h-12 text-blue-600 mx-auto" />
              <h3 className="text-xl font-semibold mt-3">Latest Government Jobs</h3>
              <p className="text-gray-600 mt-2">
                Verified and frequently updated government job notifications.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow hover:shadow-md transition">
              <DocumentArrowDownIcon className="w-12 h-12 text-blue-600 mx-auto" />
              <h3 className="text-xl font-semibold mt-3">Easy Resume Builder</h3>
              <p className="text-gray-600 mt-2">
                Create a professional resume in minutes.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow hover:shadow-md transition">
              <MapPinIcon className="w-12 h-12 text-blue-600 mx-auto" />
              <h3 className="text-xl font-semibold mt-3">Help Centers Near You</h3>
              <p className="text-gray-600 mt-2">
                Find NMK support centers across Maharashtra.
              </p>
            </div>
          </section>

          {/* Latest Jobs */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">Latest Job Notifications</h2>
              <Link className="text-blue-600 font-semibold hover:underline" to="/jobs">
                View All
              </Link>
            </div>

            {loading ? (
              <p className="text-gray-600">Loading...</p>
            ) : latestJobs.length === 0 ? (
              <p>No recent jobs available.</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {latestJobs.map((job) => (
                  <div
                    key={job._id}
                    className="p-5 border rounded-lg bg-white shadow-sm hover:shadow-md transition"
                  >
                    <h3 className="text-xl font-semibold">{job.title}</h3>
                    <p className="text-gray-600 text-sm">{job.organization}</p>

                    <div className="flex gap-3 mt-2 text-sm text-gray-700">
                      <span>📍 {job.location || "—"}</span>
                      <span>🎓 {job.qualification || "—"}</span>
                    </div>

                    <p className="text-red-600 font-medium text-sm mt-1">
                      Last Date:{" "}
                      {job.lastDate
                        ? new Date(job.lastDate).toLocaleDateString()
                        : "—"}
                    </p>

                    <Link
                      to={`/jobs/${job._id}`}
                      className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* ---------------- RIGHT COLUMN ---------------- */}
        <div className="space-y-4">
          {!loadingPosters && posters.length > 0 && (
            <div className="sticky top-24">
              <PosterCarousel posters={posters} />
            </div>
          )}
        </div>

      </section>

      {/* -------------------------------------------------- */}
      {/* WHATSAPP + GUIDANCE (unchanged) */}
      {/* -------------------------------------------------- */}
      <section className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {/* WhatsApp */}
        <div className="relative bg-white rounded-xl shadow-sm border p-8 group hover:shadow-md transition">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-100 rounded-bl-3xl opacity-50 group-hover:opacity-70"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                className="w-10 h-10"
                alt="WhatsApp Icon"
              />
              <h2 className="text-2xl font-bold text-gray-800">WhatsApp Channel</h2>
            </div>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Get instant job alerts & notifications directly on WhatsApp.
            </p>
            <a
              href="#"
              target="_blank"
              className="mt-6 inline-block bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Join Now →
            </a>
          </div>
        </div>

        {/* Guidance */}
        <div className="relative bg-white rounded-xl shadow-sm border p-8 group hover:shadow-md transition">
          <div className="absolute top-0 left-0 w-24 h-24 bg-yellow-100 rounded-br-3xl opacity-50 group-hover:opacity-70"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3938/3938061.png"
                className="w-10 h-10"
                alt="Guidance Icon"
              />
              <h2 className="text-2xl font-bold text-gray-800">Career Guidance</h2>
            </div>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Read expert articles on exams, interviews & skill development.
            </p>
            <Link
              to="/guidance"
              className="mt-6 inline-block bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-yellow-700 transition"
            >
              Explore Guidance →
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* STATS SECTION */}
      {/* -------------------------------------------------- */}
      <section className="bg-white p-10 rounded-xl shadow max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">NMK in Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-extrabold text-blue-600">2M+</p>
            <p className="text-gray-600">Users Served</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-blue-600">10K+</p>
            <p className="text-gray-600">Govt Jobs Posted</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-blue-600">500+</p>
            <p className="text-gray-600">Help Centers</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-blue-600">4.5⭐</p>
            <p className="text-gray-600">User Rating</p>
          </div>
        </div>
      </section>

      {/* AGE MODAL */}
      <AgeCalculatorModal
        isOpen={openAgeModal}
        onClose={() => setOpenAgeModal(false)}
      />
    </div>
  );
}
