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
      className="w-full scroll-mt-20 sm:scroll-mt-24 max-sm:flex max-sm:flex-col max-sm:items-center"
    >

      <div className="mb-8 sm:mb-12 md:mb-14">

        <h2 className="text-[1.6rem] leading-tight sm:text-4xl md:text-5xl font-bold uppercase tracking-wider max-sm:text-center">
          {title}
        </h2>

      </div>

      {children}

    </section>
  );
}
