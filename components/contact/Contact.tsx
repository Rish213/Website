interface ContactProps {
  className?: string;
}

const boxClassName =
  "w-full min-h-[2lh] flex flex-col justify-center rounded-box border border-white/20 bg-white/[0.04] backdrop-blur-sm";

const boxInsetStyle = { padding: "var(--contact-inset)" } as const;

const labelClassName =
  "font-bold text-white uppercase tracking-widest text-base md:text-lg";

const valueClassName = "text-lg leading-relaxed text-white/45 font-mono";

const linkClassName =
  "block text-lg text-white/45 font-mono hover:text-white/80 transition-colors";

export default function Contact({ className = "" }: ContactProps) {
  return (
    <div
      className={`flex flex-col gap-6 md:gap-8 w-full max-w-full md:max-w-2xl max-sm:mx-auto max-sm:items-center max-sm:text-center ${className}`}
    >

      <div className={boxClassName}>
        <div style={boxInsetStyle}>
          <p className="text-lg leading-relaxed">
            <span className={labelClassName}>Email</span>
            <span className="text-white/50">: </span>
            <a
              href="mailto:rp.rishipawar213@gmail.com"
              className={`${valueClassName} break-all hover:text-white/80 transition-colors`}
            >
              rp.rishipawar213@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div className={boxClassName}>
        <div style={boxInsetStyle}>
          <p className="text-lg leading-relaxed">
            <span className={labelClassName}>Phone</span>
            <span className="text-white/50">: </span>
            <a
              href="tel:+919923283082"
              className={`${valueClassName} hover:text-white/80 transition-colors`}
            >
              +91 9923283082
            </a>
          </p>
        </div>
      </div>

      <div className={boxClassName}>
        <div style={boxInsetStyle}>
          <p className={labelClassName}>Socials</p>
          <div className="mt-2 flex flex-col gap-2 max-sm:items-center">
            <a href="https://www.linkedin.com/in/rishi-pawar" className={linkClassName}>
              LinkedIn
            </a>
            <a href="https://x.com/Rish213_" className={linkClassName}>
              Twitter
            </a>
            <a href="https://github.com/Rish213" className={linkClassName}>
              GitHub
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
