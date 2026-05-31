import DrawingSheetModal from "./DrawingSheetModal";

interface Project {
  title: string;
  status: string;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  media: string[];
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const sectionHeading =
  "text-sm font-bold uppercase tracking-widest border-b border-black/20 pb-2 mb-4";

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <DrawingSheetModal
      onClose={onClose}
      titleBlock={{
        rows: [
          [{ label: "TITLE :", value: project.title }],
          [{ label: "STATUS :", value: `[${project.status}]` }],
          [
            { label: "REVISION :", value: "A1" },
            { label: "DATE :", value: "[placeholder]" },
          ],
          [
            { label: "DRAWN BY :", value: "Rishi Pawar" },
            { label: "SHEET :", value: "01" },
          ],
        ],
      }}
    >
      <section className="mb-10">
        <h3 className={sectionHeading}>Overview</h3>
        <p className="text-sm leading-relaxed text-black/80">
          {project.fullDescription || project.shortDescription}
        </p>
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Tech Stack</h3>
        <div className="flex flex-wrap gap-3">
          {project.techStack.length > 0 ? (
            project.techStack.map((tech) => (
              <span
                key={tech}
                className="border border-black/25 px-3 py-1.5 text-xs uppercase tracking-wide text-black/75"
              >
                {tech}
              </span>
            ))
          ) : (
            <p className="text-sm text-black/50">Tech stack placeholder.</p>
          )}
        </div>
      </section>

      <section>
        <h3 className={sectionHeading}>Media</h3>
        <div className="h-[280px] border border-black/20 bg-black/[0.04] flex items-center justify-center text-xs uppercase tracking-widest text-black/40">
          FIG 01 — Media placeholder
        </div>
      </section>
    </DrawingSheetModal>
  );
}
