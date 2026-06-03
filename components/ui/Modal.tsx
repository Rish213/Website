interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {

  if (!isOpen) return null;

  return (

    <div
      className="
      fixed
      inset-0
      z-50

      flex
      items-center
      justify-center

      bg-black/70
      backdrop-blur-sm
    "
    >

      {/* MODAL PANEL */}
      <div
        className="
        relative

        w-[calc(100vw-1.5rem)]
        sm:w-[90vw]
        max-w-[1200px]

        h-[90dvh]
        sm:h-[85vh]

        overflow-y-auto

        rounded-box

        bg-[#f5f5f0]

        border-2
        border-black/10

        shadow-2xl
      "
      >

        {/* HEADER */}
        <div
          className="
          sticky
          top-0
          z-10

          flex
          items-center
          justify-between

          px-5 sm:px-10
          py-4 sm:py-6

          border-b
          border-black/10

          bg-[#f5f5f0]
        "
        >

          <h2
            className="
            text-xl sm:text-3xl
            font-bold
            tracking-wide
            text-black
          "
          >
            {title}
          </h2>

          <button
            onClick={onClose}
            className="
            px-4
            py-2

            rounded-box

            border
            border-black/20

            text-black

            hover:bg-black
            hover:text-white

            transition-all
          "
          >
            Close
          </button>

        </div>

        {/* CONTENT */}
        <div className="p-5 sm:p-10 text-black">

          {children}

        </div>

      </div>

    </div>
  );
}