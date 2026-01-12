import { portfolioConfig } from "../config/portfolio";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 text-center">
      <h2 className="text-3xl font-semibold mb-4">
        Let’s Work Together
      </h2>
      <p className="text-gray-600 mb-6">
        Feel free to reach out for collaborations or projects.
      </p>
      <a
        href={`mailto:${portfolioConfig.email}`}
        className="inline-block px-6 py-3 bg-black text-white rounded-lg"
      >
        Contact Me
      </a>
    </section>
  );
}
