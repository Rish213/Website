interface PageEdgeSpacerProps {
  edge: "top" | "bottom";
}

/**
 * Reserves space so content clears the fixed navbar (top)
 * and stays inside the blueprint double-border frame (bottom).
 */
export default function PageEdgeSpacer({ edge }: PageEdgeSpacerProps) {
  const topClasses =
    "min-h-[4.25rem] sm:min-h-[max(5.5rem,13vh)]";
  const bottomClasses =
    "min-h-[4.25rem] sm:min-h-[max(5.5rem,13vh)]";

  return (
    <div
      aria-hidden="true"
      className={`w-full shrink-0 ${edge === "top" ? topClasses : bottomClasses}`}
    />
  );
}
