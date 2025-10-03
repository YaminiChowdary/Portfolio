import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="p-8 bg-gray-200 max-w-4xl mx-auto text-center" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-gray-700">Feel free to reach out to me at:</p>
      <p className="mt-2">
        <a href="mailto:yanamaddiyamini@gmail.com" className="inline-block text-blue-700 font-semibold bg-white px-3 py-2 rounded shadow" aria-label="Send email to Yamini">yanamaddiyamini@gmail.com</a>
      </p>
      <p className="mt-4">Or connect with me on 
        <a href="https://www.linkedin.com/in/yourprofile" className="text-blue-500 underline ml-1" aria-label="LinkedIn profile (opens in new tab)" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span className="mx-2">|</span>
        <a href="https://github.com/yaminiyannamaddi" className="text-blue-500 underline" aria-label="GitHub profile (opens in new tab)" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </section>
  );
}
