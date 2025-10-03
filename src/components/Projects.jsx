import React from "react";

export default function Projects() {
  const projects = [
    { name: "AI-Powered PR Review System", desc: "Built during UOPX internship hackathon; automated PR reviews using LLMs." },
    { name: "Real-time Sports Scoring App", desc: "Python app used in 10+ events for live score updates." },
    { name: "Interactive College Website", desc: "React-based website reducing navigation time for 500+ students." }
  ];

  return (
    <section id="projects" className="p-8 max-w-4xl mx-auto" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="text-3xl font-bold mb-4">Projects</h2>
      <ul className="space-y-4">
        {projects.map((project, idx) => (
          <li key={idx}>
            <div
              role="button"
              tabIndex={0}
              className="project-card border p-4 rounded-lg shadow bg-white cursor-pointer transition-transform"
              aria-label={`Open details for ${project.name}`}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { /* placeholder for action */ } }}
            >
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="text-gray-700">{project.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
