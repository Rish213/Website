interface ContainerProps {
  children: React.ReactNode;
}

export default function Container({
  children,
}: ContainerProps) {
  return (
    <div className="w-full max-w-[1500px] px-7 sm:px-8 md:px-10 xl:px-16 max-sm:flex max-sm:flex-col max-sm:items-center">
      <div className="w-full max-sm:max-w-[22rem] max-sm:mx-auto max-sm:text-center sm:contents">
        {children}
      </div>
    </div>
  );
}
