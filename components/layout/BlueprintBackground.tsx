import "@/styles/blueprint.css";

interface BlueprintBackgroundProps {
  children: React.ReactNode;
}

export default function BlueprintBackground({
  children,
}: BlueprintBackgroundProps) {
  return (
    <div className="blueprint-bg w-full min-h-dvh">
      <div className="blueprint-vignette" />

      <div className="relative z-10 w-full min-h-dvh flex flex-col">
        {children}
      </div>
    </div>
  );
}
