export const sectionHeading =
  "text-sm font-bold uppercase tracking-widest border-b border-black/20 pb-2 mb-4 text-black";

export function CheckList({
  items,
  placeholder,
}: {
  items: string[];
  placeholder: string;
}) {
  if (!items || items.length === 0) {
    return (
      <div className="min-h-[120px] border border-black/20 bg-black/[0.04] p-4 text-sm drawing-sheet-placeholder">
        {placeholder}
      </div>
    );
  }

  return (
    <ul className="grid gap-2 text-sm">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className="mt-1 h-3.5 w-3.5 shrink-0 border border-black/40"
            aria-hidden="true"
          />
          <span className="leading-relaxed text-black">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SheetMediaGallery({ media }: { media: string[] }) {
  if (!media || media.length === 0) {
    return (
      <div className="h-[220px] border border-black/20 bg-black/[0.04] flex items-center justify-center text-xs uppercase tracking-widest drawing-sheet-placeholder">
        FIG 01 — Media placeholder
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {media.map((src) => {
        const isVideo = src.toLowerCase().endsWith(".mp4");
        return (
          <div key={src} className="sheet-media-frame">
            {isVideo ? (
              <div className="sheet-media-inner">
                <video src={src} controls className="sheet-media-video" />
              </div>
            ) : (
              <div className="sheet-media-inner">
                <img
                  src={src}
                  alt="Sheet media"
                  className="sheet-media-img"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
