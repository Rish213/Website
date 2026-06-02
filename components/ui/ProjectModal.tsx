import DrawingSheetModal from "./DrawingSheetModal";
import {
  CheckList,
  sectionHeading,
  SheetMediaGallery,
} from "./sheet-modal-parts";

interface Project {
  title: string;
  status: string;
  modalOverview?: string;
  shortDescription?: string;
  responsibilities: string[];
  achievements: string[];
  tools: string[];
  learning: string[];
  media: string[];
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const overview =
    project.modalOverview || project.shortDescription || "Add project overview.";

  return (
    <DrawingSheetModal
      onClose={onClose}
      titleBlock={{
        rows: [
          [{ label: "TITLE :", value: project.title }],
          [{ label: "STATUS :", value: `[${project.status}]` }],
          [
            { label: "REVISION :", value: "A1" },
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
        <p className="text-sm leading-relaxed text-black">{overview}</p>
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Responsibilities</h3>
        <CheckList
          items={project.responsibilities}
          placeholder="Add responsibilities placeholder."
        />
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Key Contributions & Achievements</h3>
        <CheckList
          items={project.achievements}
          placeholder="Add key contributions placeholder."
        />
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Media</h3>
        <SheetMediaGallery media={project.media} />
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Technologies & Tools</h3>
        <CheckList
          items={project.tools}
          placeholder="Add tools placeholder."
        />
      </section>

      <section>
        <h3 className={sectionHeading}>Learning & Growth</h3>
        <CheckList
          items={project.learning}
          placeholder="Add learning placeholder."
        />
      </section>
    </DrawingSheetModal>
  );
}
