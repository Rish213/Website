import DrawingSheetModal from "./DrawingSheetModal";
import {
  CheckList,
  sectionHeading,
  SheetMediaGallery,
} from "./sheet-modal-parts";

interface Experience {
  company: string;
  role: string;
  duration: string;
  modalOverview: string;
  responsibilities: string[];
  tools: string[];
  learning: string[];
  media: string[];
}

interface ExperienceModalProps {
  experience: Experience;
  onClose: () => void;
}

export default function ExperienceModal({
  experience,
  onClose,
}: ExperienceModalProps) {
  return (
    <DrawingSheetModal
      onClose={onClose}
      titleBlock={{
        rows: [
          [{ label: "ORGANIZATION :", value: experience.company }],
          [{ label: "ROLE :", value: experience.role }],
          [
            { label: "PERIOD :", value: experience.duration },
            { label: "RECORD :", value: "OPERATIONAL" },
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
        <p className="text-sm leading-relaxed text-black">
          {experience.modalOverview}
        </p>
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Responsibilities</h3>
        <CheckList
          items={experience.responsibilities}
          placeholder="Add responsibilities placeholder."
        />
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Media</h3>
        <SheetMediaGallery media={experience.media} />
      </section>

      <section className="mb-10">
        <h3 className={sectionHeading}>Technologies & Tools</h3>
        <CheckList
          items={experience.tools}
          placeholder="Add tools placeholder."
        />
      </section>

      <section>
        <h3 className={sectionHeading}>Learning & Growth</h3>
        <CheckList
          items={experience.learning}
          placeholder="Add learning placeholder."
        />
      </section>
    </DrawingSheetModal>
  );
}
