import DrawingSheetModal from "./DrawingSheetModal";

interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
}

interface ExperienceModalProps {
  experience: Experience;
  onClose: () => void;
}

const sectionHeading =
  "text-sm font-bold uppercase tracking-widest border-b border-black/20 pb-2 mb-4";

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
        <p className="text-sm leading-relaxed text-black/80">
          {experience.description}
        </p>
      </section>

      <section>
        <h3 className={sectionHeading}>Responsibilities</h3>
        <div className="min-h-[120px] border border-black/20 bg-black/[0.04] p-4 text-sm text-black/50">
          Add responsibilities placeholder.
        </div>
      </section>
    </DrawingSheetModal>
  );
}
