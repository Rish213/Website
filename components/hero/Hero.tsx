import Image from "next/image";

const RESUME_PDF = `/Resume/${encodeURIComponent("Resume- Rishi Pawar.pdf")}`;

export default function Hero() {
  return (
    <section className="w-full max-sm:flex max-sm:flex-col max-sm:items-center">

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 sm:gap-8 w-full max-sm:justify-items-center">

        <div className="flex flex-col justify-center max-sm:items-center max-sm:text-center">

          <h1 className="text-[1.65rem] leading-[1.15] sm:text-4xl md:text-6xl lg:text-[4rem] font-bold sm:leading-tight tracking-wide">
            UAV Systems & Design
            <br />
            Engineer
          </h1>

          <p className="mt-5 sm:mt-8 text-base sm:text-lg md:text-xl max-w-xl leading-relaxed text-white/75">
            Building autonomous UAV systems, embedded tools, and robotics platforms through rapid prototyping and systems integration.
          </p>

          <div className="flex flex-col max-sm:w-full sm:flex-row sm:flex-wrap gap-3 sm:gap-6 mt-5 sm:mt-[4vh]">

            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto sm:min-w-[11rem] px-6 sm:px-12 py-3.5 sm:py-5 border border-white rounded-box text-sm sm:text-lg text-white font-semibold hover:bg-white hover:text-[#00206A] transition-all duration-300 text-center"
            >
              Resume
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto sm:min-w-[11rem] px-6 sm:px-12 py-3.5 sm:py-5 bg-red-600 rounded-box text-sm sm:text-lg text-white font-semibold hover:bg-red-500 transition-all duration-300 text-center"
            >
              Contact
            </a>

          </div>

        </div>

        <div className="flex items-center justify-center lg:justify-center lg:pr-20">

          <div className="flex flex-col items-center">

            <div className="relative">

              <div className="w-[168px] h-[168px] sm:w-[240px] sm:h-[240px] rounded-full border-2 border-white/80 flex items-center justify-center">
                <div className="w-[154px] h-[154px] sm:w-[220px] sm:h-[220px] rounded-full border border-white/40 bg-white/10 overflow-hidden relative">
                  <Image
                    src="/images/profile/Headshot.jpeg"
                    alt="Headshot"
                    fill
                    sizes="(max-width: 640px) 154px, 220px"
                    className="object-cover object-center grayscale scale-110"
                    priority
                  />
                </div>
              </div>

            </div>

            <div className="mt-5 sm:mt-8 w-full max-w-[14rem] sm:max-w-[16rem] px-6 sm:px-14 py-3.5 sm:py-5 border border-white/60 rounded-box backdrop-blur-sm text-center">

              <p className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">
                Rishi Pawar
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
