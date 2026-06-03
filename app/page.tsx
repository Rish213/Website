import BlueprintBackground from "@/components/layout/BlueprintBackground";
import Container from "@/components/layout/Container";
import PageEdgeSpacer from "@/components/layout/PageEdgeSpacer";

import Hero from "@/components/hero/Hero";
import Section from "@/components/layout/Section";

import Navbar from "@/components/layout/Navbar";
import Contact from "@/components/contact/Contact";
import { skillCategories } from "@/data/skills";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import ExperienceCard from "@/components/ui/ExperienceCard";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Home() {
  return (
    <BlueprintBackground>

      <Navbar />
      <PageEdgeSpacer edge="top" />

      <main className="w-full flex-1 flex flex-col items-center">

        <div className="flex-1 w-full flex flex-col items-center">

          <Container>

            <div className="w-full flex flex-col gap-[6.5vh] sm:gap-[10vh]">

              <Hero />

              <Section id="experience" title="Experience">

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-8 w-full">

                  {experiences.map((experience) => (
                    <ExperienceCard
                      key={experience.company}
                      experience={experience}
                    />
                  ))}

                </div>

              </Section>

              <Section id="projects" title="Projects">

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-8 w-full">

                  {projects.map((project, index) => (
                    <ProjectCard
                      key={`${project.title}-${index}`}
                      project={project}
                    />
                  ))}

                </div>

              </Section>

              <Section id="skills" title="Skills">

                <div className="flex flex-col gap-10">

                  {skillCategories.map((group) => (

                    <div key={group.category}>

                      <h3 className="text-base sm:text-xl font-semibold mb-3 sm:mb-4 text-white/80 uppercase tracking-wider max-sm:text-center">
                        {group.category}
                      </h3>

                      <div className="flex flex-wrap gap-2.5 sm:gap-4 max-sm:justify-center">

                        {group.skills.map((skill) => (

                          <div
                            key={skill}
                            className="
                              rounded-box
                              border border-white/20
                              bg-white/[0.04]
                              text-white/80
                              backdrop-blur-sm
                              text-sm sm:text-base tracking-wide
                            "
                            style={{ padding: "var(--skill-chip-padding)" }}
                          >
                            {skill}
                          </div>

                        ))}

                      </div>

                    </div>

                  ))}

                </div>

              </Section>

              <Section id="contact" title="Get In Touch">

                <Contact />

              </Section>

            </div>

          </Container>

        </div>

        <PageEdgeSpacer edge="bottom" />

      </main>

    </BlueprintBackground>
  );
}
