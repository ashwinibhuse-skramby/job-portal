import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import templates from "../../data/resumeTemplates.json";

import {
  User,
  BookOpen,
  Briefcase,
  Star,
  FolderKanban
} from "lucide-react";

import ResumeSidebar from "../../components/ResumeSidebar";

export default function ResumeForm() {
  const { templateId } = useParams();
  const navigate = useNavigate();

  const steps = [
    { label: "Personal Info", icon: <User size={18} /> },
    { label: "Education", icon: <BookOpen size={18} /> },
    { label: "Experience", icon: <Briefcase size={18} /> },
    { label: "Skills", icon: <Star size={18} /> },
    { label: "Projects", icon: <FolderKanban size={18} /> }
  ];

  const selectedTemplate = templates.find((t) => t.id === templateId);

  const [step, setStep] = useState(1);
  const [collapsed, setCollapsed] = useState(false);

  const [formData, setFormData] = useState({
    personal: { fullName: "", email: "", phone: "", address: "" },
    education: [{ degree: "", year: "", institute: "" }],
    experience: [{ company: "", role: "", duration: "" }],
    skills: "",
    projects: [{ title: "", description: "" }]
  });

  const handleChange = (section, field, value, index = 0) => {
    const updated = { ...formData };
    if (Array.isArray(updated[section])) {
      updated[section][index][field] = value;
    } else {
      updated[section][field] = value;
    }
    setFormData(updated);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const goToPreview = () => navigate("/resume/preview", { state: formData });

  return (
    <div className="flex min-h-screen w-full">

      {/* SIDEBAR */}
      <ResumeSidebar
        steps={steps}
        step={step}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        setStep={setStep}
      />

      {/* MAIN PAGE */}
      <div className="flex-1 p-6 md:p-10">

        {/* Template Header */}
        <div className="flex flex-col items-center mb-6">
          <h2 className="text-xl font-semibold">{selectedTemplate?.name}</h2>
          <img
            src={selectedTemplate?.thumbnail}
            alt="template preview"
            className="w-40 rounded shadow mt-3"
          />
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((item, index) => (
            <div key={index} className="flex-1 text-center">
              <div
                className={`h-2 rounded-full ${
                  step >= index + 1 ? "bg-blue-600" : "bg-gray-300"
                }`}
              ></div>
              <p className="text-xs mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* =====================  STEP FORMS ===================== */}

        {/* PERSONAL INFO */}
        {step === 1 && (
          <div className="space-y-4">
            <input
              className="border p-2 rounded w-full"
              placeholder="Full Name"
              onChange={(e) =>
                handleChange("personal", "fullName", e.target.value)
              }
            />
            <input
              className="border p-2 rounded w-full"
              placeholder="Email"
              onChange={(e) =>
                handleChange("personal", "email", e.target.value)
              }
            />
            <input
              className="border p-2 rounded w-full"
              placeholder="Phone Number"
              onChange={(e) =>
                handleChange("personal", "phone", e.target.value)
              }
            />
            <textarea
              className="border p-2 rounded w-full"
              placeholder="Address"
              onChange={(e) =>
                handleChange("personal", "address", e.target.value)
              }
            />
          </div>
        )}

        {/* EDUCATION */}
        {step === 2 && (
          <div className="space-y-4">
            {formData.education.map((edu, index) => (
              <div key={index} className="space-y-2 border p-3 rounded">
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Degree"
                  onChange={(e) =>
                    handleChange("education", "degree", e.target.value, index)
                  }
                />
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Passing Year"
                  onChange={(e) =>
                    handleChange("education", "year", e.target.value, index)
                  }
                />
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Institute"
                  onChange={(e) =>
                    handleChange(
                      "education",
                      "institute",
                      e.target.value,
                      index
                    )
                  }
                />
              </div>
            ))}

            <button
              className="bg-green-500 text-white px-3 py-1 rounded"
              onClick={() =>
                setFormData({
                  ...formData,
                  education: [
                    ...formData.education,
                    { degree: "", year: "", institute: "" }
                  ]
                })
              }
            >
              + Add More Education
            </button>
          </div>
        )}

        {/* EXPERIENCE */}
        {step === 3 && (
          <div className="space-y-4">
            {formData.experience.map((exp, index) => (
              <div key={index} className="space-y-2 border p-3 rounded">
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Company"
                  onChange={(e) =>
                    handleChange("experience", "company", e.target.value, index)
                  }
                />
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Role"
                  onChange={(e) =>
                    handleChange("experience", "role", e.target.value, index)
                  }
                />
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Duration (e.g., 2022–2024)"
                  onChange={(e) =>
                    handleChange(
                      "experience",
                      "duration",
                      e.target.value,
                      index
                    )
                  }
                />
              </div>
            ))}

            <button
              className="bg-green-500 text-white px-3 py-1 rounded"
              onClick={() =>
                setFormData({
                  ...formData,
                  experience: [
                    ...formData.experience,
                    { company: "", role: "", duration: "" }
                  ]
                })
              }
            >
              + Add More Experience
            </button>
          </div>
        )}

        {/* SKILLS */}
        {step === 4 && (
          <textarea
            className="border p-2 rounded w-full"
            placeholder="Enter skills (comma separated)"
            onChange={(e) => handleChange("skills", "", e.target.value)}
          />
        )}

        {/* PROJECTS */}
        {step === 5 && (
          <div className="space-y-4">
            {formData.projects.map((proj, index) => (
              <div key={index} className="space-y-2 border p-3 rounded">
                <input
                  className="border p-2 rounded w-full"
                  placeholder="Project Title"
                  onChange={(e) =>
                    handleChange("projects", "title", e.target.value, index)
                  }
                />
                <textarea
                  className="border p-2 rounded w-full"
                  placeholder="Project Description"
                  onChange={(e) =>
                    handleChange(
                      "projects",
                      "description",
                      e.target.value,
                      index
                    )
                  }
                />
              </div>
            ))}

            <button
              className="bg-green-500 text-white px-3 py-1 rounded"
              onClick={() =>
                setFormData({
                  ...formData,
                  projects: [
                    ...formData.projects,
                    { title: "", description: "" }
                  ]
                })
              }
            >
              + Add More Projects
            </button>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between py-10">
          {step > 1 && (
            <button
              className="px-4 py-2 bg-gray-300 rounded"
              onClick={prevStep}
            >
              Back
            </button>
          )}

          {step < 5 ? (
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded"
              onClick={nextStep}
            >
              Next
            </button>
          ) : (
            <button
              className="px-4 py-2 bg-green-600 text-white rounded"
              onClick={goToPreview}
            >
              Preview Resume
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
