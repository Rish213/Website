interface ContainerProps {
  children: React.ReactNode;
}

export default function Container({
  children,
}: ContainerProps) {
  return (
    <div className="w-full max-w-[1500px] px-6 md:px-10 xl:px-16">
      {children}
    </div>
  );
}
