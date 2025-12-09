import React, { useEffect, useState, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../utils/api";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";

export default function Jobs() {
  const location = useLocation();

  // If user came from Eligibility Checker
  const eligibleJobs = location.state?.eligibleJobs || null;

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [qualification, setQualification] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  // NEW TYPE FILTER
  const [typeFilter, setTypeFilter] = useState("All");

  const [sortBy, setSortBy] = useState("latest");

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState(false);

  /* ----------------------------------------------
   LOAD JOBS (SHOW ONLY ACTIVE JOBS)
---------------------------------------------- */
  useEffect(() => {
    let mounted = true;

    const loadJobs = async () => {
      try {
        setLoading(true);

        if (eligibleJobs) {
          if (mounted) setJobs(eligibleJobs);
        } else {
          const res = await api.get("/jobs");

          const activeOnly = (res.data || []).filter(j => j.status === "active");

          if (mounted) setJobs(activeOnly);
        }
      } catch (err) {
        console.error("Error loading jobs:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadJobs();
    const interval = setInterval(loadJobs, 60000);
    return () => {
      clearInterval(interval);
      mounted = false;
    };
  }, [eligibleJobs]);

  /* ----------------------------------------------
     UNIQUE FILTER OPTIONS
  ---------------------------------------------- */
  const uniqueQualifications = useMemo(() => {
    const q = jobs.map((j) => j.qualification).filter(Boolean);
    return ["All", ...new Set(q)];
  }, [jobs]);

  const uniqueLocations = useMemo(() => {
    const loc = jobs.map((j) => j.location).filter(Boolean);
    return ["All", ...new Set(loc)];
  }, [jobs]);

  // NEW: UNIQUE TYPES
  const uniqueTypes = useMemo(() => {
    const t = jobs.map((j) => j.type).filter(Boolean);
    return ["All", ...new Set(t)];
  }, [jobs]);

  /* ----------------------------------------------
     FILTERING + SORTING
  ---------------------------------------------- */
  const filteredJobs = useMemo(() => {
    let list = [...jobs];
    const s = search.toLowerCase();

    // Search
    if (search.trim() !== "") {
      list = list.filter(
        (job) =>
          job.title.toLowerCase().includes(s) ||
          job.organization.toLowerCase().includes(s) ||
          (job.location && job.location.toLowerCase().includes(s)) ||
          (job.qualification && job.qualification.toLowerCase().includes(s))
      );
    }

    // Qualification filter
    if (qualification !== "All") {
      list = list.filter((job) => job.qualification === qualification);
    }

    // Location filter
    if (locationFilter !== "All") {
      list = list.filter((job) => job.location === locationFilter);
    }

    // NEW: Type filter
    if (typeFilter !== "All") {
      list = list.filter((job) => job.type === typeFilter);
    }

    // Sorting
    list.sort((a, b) => {
      if (sortBy === "latest")
        return new Date(b.createdAt) - new Date(a.createdAt);

      if (sortBy === "oldest")
        return new Date(a.createdAt) - new Date(b.createdAt);

      if (sortBy === "lastDateNear")
        return new Date(a.lastDate) - new Date(b.lastDate);

      if (sortBy === "lastDateFar")
        return new Date(b.lastDate) - new Date(a.lastDate);

      return 0;
    });

    return list;
  }, [jobs, search, qualification, locationFilter, typeFilter, sortBy]);

  /* ----------------------------------------------
     LOADING
  ---------------------------------------------- */
  if (loading)
    return <div className="text-center py-10 text-lg">Loading jobs…</div>;

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex items-start justify-between">
        <h1 className="text-3xl font-bold">Latest Job Notifications</h1>

        {eligibleJobs && (
          <div className="text-right">
            <div className="text-sm text-gray-600">
              Showing eligible jobs (based on your profile)
            </div>
            <Link to="/jobs" className="text-blue-600 underline text-sm">
              Show all jobs
            </Link>
          </div>
        )}
      </div>

      {/* SEARCH BAR */}
      <div className="bg-white p-4 shadow rounded-lg flex items-center gap-2">
        <MagnifyingGlassIcon className="w-5 h-5 text-gray-600" />
        <input
          type="text"
          placeholder="Search jobs…"
          className="w-full outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ACCORDION FILTERS */}
      <div className="bg-white border rounded-lg shadow">
        <button
          className="w-full flex justify-between items-center px-4 py-3 font-semibold"
          onClick={() => setOpenAccordion(!openAccordion)}
        >
          <span className="flex items-center gap-2">
            <FunnelIcon className="w-5 h-5" />
            Filters
          </span>
          <ChevronDownIcon
            className={`w-5 h-5 transition ${
              openAccordion ? "rotate-180" : ""
            }`}
          />
        </button>

        {openAccordion && (
          <div className="p-4 space-y-6 border-t">

            {/* QUALIFICATION FILTER */}
            <div>
              <p className="font-semibold mb-2">Qualification</p>
              <div className="flex flex-wrap gap-2">
                {uniqueQualifications.map((q) => (
                  <button
                    key={q}
                    onClick={() => setQualification(q)}
                    className={`px-3 py-1 text-sm rounded border ${
                      qualification === q
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* LOCATION FILTER */}
            <div>
              <p className="font-semibold mb-2">Location</p>
              <div className="flex flex-wrap gap-2">
                {uniqueLocations.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLocationFilter(l)}
                    className={`px-3 py-1 text-sm rounded border ${
                      locationFilter === l
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* NEW TYPE FILTER */}
            <div>
              <p className="font-semibold mb-2">Job Type</p>
              <div className="flex flex-wrap gap-2">
                {uniqueTypes.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    className={`px-3 py-1 text-sm rounded border ${
                      typeFilter === t
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* SORTING */}
            <div>
              <p className="font-semibold mb-2">Sort By</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { val: "latest", label: "Newest First" },
                  { val: "oldest", label: "Oldest First" },
                  { val: "lastDateNear", label: "Last Date Near" },
                  { val: "lastDateFar", label: "Last Date Far" },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => setSortBy(opt.val)}
                    className={`px-3 py-1 text-sm rounded border ${
                      sortBy === opt.val
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>

      {/* JOB LIST */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredJobs.length === 0 ? (
          <p>No jobs available.</p>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job._id}
              className="p-5 border rounded-lg bg-white shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold">{job.title}</h3>
              <p className="text-gray-600 text-sm">{job.organization}</p>

              <div className="flex gap-3 mt-2 text-sm text-gray-700">
                <span>📍 {job.location || "—"}</span>
                <span>🎓 {job.qualification || "—"}</span>
                <span>💼 {job.type || "—"}</span>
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
          ))
        )}
      </div>
    </div>
  );
}
