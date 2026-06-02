import { skillCategories } from "../../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full max-w-[1400px] mx-auto mt-40"
    >
      <h2 className="text-5xl font-bold mb-12 uppercase tracking-wider">
        Skills
      </h2>

      <div className="flex flex-col gap-10">

        {skillCategories.map((group) => (

          <div key={group.category}>

            <h3 className="text-xl font-semibold mb-4 text-white/80 uppercase tracking-wider">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-4">

              {group.skills.map((skill) => (

                <div
                  key={skill}
                  className="rounded-box border border-white/20 bg-white/5 backdrop-blur-sm text-base tracking-wide"
                  style={{ padding: "var(--skill-chip-padding)" }}
                >
                  {skill}
                </div>

              ))}

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}