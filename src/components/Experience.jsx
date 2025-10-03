import React from "react";

export default function Experience() {
  return (
    <section className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Experience</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold">Software Engineer | Capgemini</h3>
          <p className="text-gray-600">Dec 2022 – Jul 2024</p>
          <ul className="list-disc ml-6 mt-2 text-gray-700">
            <li>Designed and optimized 50+ SAP calculation views, reducing runtime by 25%.</li>
            <li>Built React-based internal apps improving responsiveness by 30%.</li>
            <li>Integrated SAP backends with React frontends, delivering 5+ enterprise solutions.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold">Application Engineer Intern | University of Phoenix</h3>
          <p className="text-gray-600">2023</p>
          <ul className="list-disc ml-6 mt-2 text-gray-700">
            <li>Developed React-based account creation flows.</li>
            <li>Built AI-powered PR review system; won 1st place in intern hackathon.</li>
            <li>Integrated Everest email tools with existing systems.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold">Software Engineer Intern | Manac Infotech</h3>
          <p className="text-gray-600">2021</p>
          <ul className="list-disc ml-6 mt-2 text-gray-700">
            <li>Built interactive college website with optimized navigation for 500+ students.</li>
            <li>Created Python-based real-time sports scoring app for 10+ events.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
