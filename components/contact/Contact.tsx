interface ContactProps {
  className?: string;
}

const boxClassName =
  "w-full min-h-[2lh] flex flex-col justify-center rounded-2xl border border-white/20 bg-white/[0.04] backdrop-blur-sm p-8 md:p-10";

const labelClassName =
  "font-bold text-white uppercase tracking-widest text-base md:text-lg";

const valueClassName = "text-lg leading-relaxed text-white/45 font-mono";

const linkClassName =
  "block text-lg text-white/45 font-mono hover:text-white/80 transition-colors";

export default function Contact({ className = "" }: ContactProps) {
  return (
    <div className={`flex flex-col gap-6 md:gap-8 w-full max-w-[50vw] ${className}`}>

      <div className={boxClassName}>
        <p className="text-lg leading-relaxed">
          <span className={labelClassName}>Email</span>
          <span className="text-white/50">: </span>
          <span className={valueClassName}>[placeholder]</span>
        </p>
      </div>

      <div className={boxClassName}>
        <p className="text-lg leading-relaxed">
          <span className={labelClassName}>Phone</span>
          <span className="text-white/50">: </span>
          <span className={valueClassName}>[placeholder]</span>
        </p>
      </div>

      <div className={boxClassName}>
        <p className={labelClassName}>Socials</p>
        <div className="mt-2 flex flex-col gap-2">
          <a href="#" className={linkClassName}>
            LinkedIn
          </a>
          <a href="#" className={linkClassName}>
            X
          </a>
          <a href="#" className={linkClassName}>
            GitHub
          </a>
        </div>
      </div>

    </div>
  );
}
