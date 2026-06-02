interface SectionProps {
  id?: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({
  id,
  title,
  children,
}: SectionProps) {
  return (

    <section
      id={id}
      className="w-full scroll-mt-24"
    >

      <div className="mb-14">

        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider">
          {title}
        </h2>

      </div>

      {children}

    </section>
  );
}
