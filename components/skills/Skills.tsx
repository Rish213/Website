import { skillCategories } from "../../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full max-w-[1400px] mx-auto mt-40"
    >
      <h2 className="text-5xl font-bold mb-12">
        Skills
      </h2>

      <div className="flex flex-col gap-10">

        {skillCategories.map((group) => (

          <div key={group.category}>

            <h3 className="text-xl font-semibold mb-4 text-white/80 tracking-wide">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-4">

              {group.skills.map((skill) => (

                <div
                  key={skill}
                  className="px-5 py-2 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm text-sm tracking-wide"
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