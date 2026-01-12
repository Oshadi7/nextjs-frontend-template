import { skills } from "../data/skills";

export default function SkillsSection() {
  return (
    <section className="py-24 px-6 bg-black-50">
      <h2 className="text-3xl font-semibold text-center mb-10">
        Skills
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 glass border rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
