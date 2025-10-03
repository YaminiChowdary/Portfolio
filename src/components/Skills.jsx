import React from "react";

export default function Skills() {
  const skills = ["React", "Next.js", "Java", "Spring Boot", "Node.js", "SAP HANA", "AWS", "LLMs", "SQL", "Docker", "Python"];

  return (
    <section className="p-8 bg-gray-200">
      <h2 className="text-3xl font-bold mb-4">Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map(skill => (
          <span key={skill} className="px-4 py-2 bg-white rounded-lg shadow text-gray-800">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
