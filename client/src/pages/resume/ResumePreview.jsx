import { useLocation } from "react-router-dom";

export default function ResumePreview() {
  const { state } = useLocation();
  const data = state;

  if (!data) return <h2>No resume data found.</h2>;

  return (
    <div className="max-w-[800px] mx-auto bg-white p-8 rounded-lg shadow space-y-6">

      {/* Header */}
      <div className="text-center border-b pb-4">
        <h1 className="text-3xl font-bold">{data.personal.fullName}</h1>
        <p className="text-gray-600">{data.personal.email} · {data.personal.phone}</p>
        <p className="text-gray-600">{data.personal.address}</p>
      </div>

      <div className="space-y-6">

        {/* Education */}
        <section>
          <h2 className="text-xl font-bold border-b pb-1 mb-3">Education</h2>
          {data.education.map((e, i) => (
            <div key={i} className="mb-2">
              <p className="font-semibold">{e.degree}</p>
              <p className="text-gray-700">{e.institute}</p>
              <p className="text-sm text-gray-500">{e.year}</p>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-xl font-bold border-b pb-1 mb-3">Experience</h2>
          {data.experience.map((e, i) => (
            <div key={i} className="mb-2">
              <p className="font-semibold">{e.company}</p>
              <p className="text-gray-700">{e.role}</p>
              <p className="text-sm text-gray-500">{e.duration}</p>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-xl font-bold border-b pb-1 mb-3">Skills</h2>
          <p>{data.skills}</p>
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-xl font-bold border-b pb-1 mb-3">Projects</h2>
          {data.projects.map((p, i) => (
            <div key={i} className="mb-2">
              <p className="font-semibold">{p.title}</p>
              <p className="text-gray-700">{p.description}</p>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}
