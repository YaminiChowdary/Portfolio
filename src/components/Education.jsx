import React from "react";

export default function Education() {
  return (
    <section className="p-8 bg-gray-200 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Education</h2>
      <ul className="space-y-4">
        <li>
          <h3 className="text-xl font-semibold">M.S. Computer Science</h3>
          <p className="text-gray-700">University of Central Missouri (GPA: 3.9)</p>
        </li>
        <li>
          <h3 className="text-xl font-semibold">B.Tech Information Technology</h3>
          <p className="text-gray-700">Adikavi Nannaya University (GPA: 3.9)</p>
        </li>
      </ul>
    </section>
  );
}
