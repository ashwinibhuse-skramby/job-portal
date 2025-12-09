import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Guidance() {
  const navigate = useNavigate();

  const items = [
    {
      title: "Government Job Guidance",
      desc: "Know exam patterns, age limits, qualifications, and upcoming notifications.",
      icon: "🏛️",
      action: () => navigate("/jobs"),
    },
    {
      title: "Private Job Guidance",
      desc: "Find the best private job roles based on skills, education, and experience.",
      icon: "💼",
      action: () => navigate("/placements"),
    },
    {
      title: "Resume Building Help",
      desc: "Create a professional resume that stands out. ATS-friendly and modern.",
      icon: "📄",
      action: () => navigate("/resume-landing"),
    },
    {
      title: "Check Your Eligibility",
      desc: "Enter details and instantly see jobs that match your profile.",
      icon: "🎯",
      action: () => navigate("/placements"),
    },
    {
      title: "Career Roadmaps",
      desc: "Get step-by-step learning paths for popular roles.",
      icon: "🗺️",
      action: () => alert("Coming Soon!"),
    },
    {
      title: "Talk to Mentor",
      desc: "Need personalised advice? Our experts will guide you.",
      icon: "👨‍🏫",
      action: () => alert("Coming Soon!"),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-6">
      {/* PAGE TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-center mb-6"
      >
        Career Guidance & Support
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-gray-600 text-center max-w-2xl mx-auto mb-10"
      >
        Get personalised help for Government exams, private jobs, resume
        building, and more. Choose a section to begin.
      </motion.p>

      {/* GRID SECTION */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white p-6 rounded-xl shadow hover:shadow-xl cursor-pointer border"
            onClick={item.action}
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* FINAL CTA */}
      <div className="text-center mt-16">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-xl font-semibold mb-4"
        >
          Not sure where to start?
        </motion.h2>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/placements")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow font-semibold"
        >
          Start with Eligibility Check
        </motion.button>
      </div>
    </div>
  );
}
