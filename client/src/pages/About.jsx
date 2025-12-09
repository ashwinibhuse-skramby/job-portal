import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-90"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About <span className="text-yellow-300">NMK</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            A modern platform helping Maharashtra’s youth find government jobs,
            build professional resumes, get career guidance, and access help centers across the state.
          </motion.p>
        </div>
      </section>

      {/* WHAT WE DO SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white shadow-lg rounded-xl p-6 text-center border border-gray-100"
          >
            <div className="text-blue-600 text-4xl mb-4">📄</div>
            <h3 className="text-xl font-semibold mb-2">Government Job Updates</h3>
            <p className="text-gray-600 text-sm">
              Daily updates of government job openings across Maharashtra with easy-to-read details.
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white shadow-lg rounded-xl p-6 text-center border border-gray-100"
          >
            <div className="text-blue-600 text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">Resume Builder</h3>
            <p className="text-gray-600 text-sm">
              Create stunning and professional resumes in minutes using our smart template builder.
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white shadow-lg rounded-xl p-6 text-center border border-gray-100"
          >
            <div className="text-blue-600 text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Career Guidance</h3>
            <p className="text-gray-600 text-sm">
              Personalized tips and guidance to help you choose the right path for your career.
            </p>
          </motion.div>
        </div>
      </section>

      {/* HELP CENTERS SECTION */}
      <section className="bg-white py-16 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Help Centers Across Maharashtra</h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            We understand that guidance is essential. That’s why NMK has help centers located
            across multiple districts in Maharashtra where users can get support and assistance.
          </p>

          <div className="mt-8">
            <Link
              to="/help-centers"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              View Help Centers
            </Link>
          </div>
        </div>
      </section>

      {/* OWNER MESSAGE */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-blue-50 border border-blue-100 rounded-xl shadow p-8 md:p-12">
          <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">Our Vision</h2>

          <p className="text-gray-700 text-center leading-relaxed max-w-3xl mx-auto">
            NMK was created with a single goal — to simplify the job-seeking process and empower
            every student, graduate, and working professional in Maharashtra.  
            Our mission is to make information accessible and provide tools that truly help you grow.
         </p>
        </div>
      </section>

    </div>
  );
}
