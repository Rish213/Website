"use client";

import "@/styles/drawing-sheet.css";

interface TitleField {
  label: string;
  value: string;
}

interface DrawingSheetModalProps {
  onClose: () => void;
  titleBlock: {
    rows: TitleField[][];
  };
  children: React.ReactNode;
}

function TitleRow({
  fields,
}: {
  fields: TitleField[];
}) {
  const columns = fields.length * 2;
  const rowClass =
    columns === 2
      ? "drawing-title-row drawing-title-row--2"
      : columns === 4
        ? "drawing-title-row drawing-title-row--4"
        : "drawing-title-row drawing-title-row--6";

  const cells: React.ReactNode[] = [];
  fields.forEach((field) => {
    cells.push(
      <span
        key={`${field.label}-l`}
        className="drawing-title-cell drawing-title-cell--label"
      >
        {field.label}
      </span>,
      <span
        key={`${field.label}-v`}
        className="drawing-title-cell drawing-title-cell--value"
      >
        {field.value}
      </span>
    );
  });

  return <div className={rowClass}>{cells}</div>;
}

export default function DrawingSheetModal({
  onClose,
  titleBlock,
  children,
}: DrawingSheetModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="
          fixed top-[3vh] bottom-[3vh] sm:top-[5vh] sm:bottom-[5vh]
          left-0 right-0
          flex justify-center
          px-4 sm:px-6 md:px-10 xl:px-16
          pointer-events-none
        "
      >
        <div
          className="drawing-sheet-shell max-w-[1500px] w-full pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={onClose}
            className="drawing-sheet-close"
          >
            Close
          </button>

          <div className="drawing-sheet">
            <div className="drawing-sheet-inner">
              <div className="drawing-title-block">
                {titleBlock.rows.map((row, index) => (
                  <TitleRow key={index} fields={row} />
                ))}
              </div>

              <div className="drawing-sheet-body">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
