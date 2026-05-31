export default function Hero() {
  return (
    <section className="w-full">

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 w-full">

        <div className="flex flex-col justify-center">

          <h1 className="text-4xl md:text-6xl lg:text-[4rem] font-bold leading-tight tracking-wide">
            UAV Systems & Design
            <br />
            Engineer
          </h1>

          <p className="mt-8 text-lg md:text-xl max-w-xl leading-relaxed text-white/75">
            Focused on autonomous systems, embedded electronics,
            and robotics prototyping.
          </p>

          <div className="flex flex-wrap gap-8 mt-10">

            <button className="px-8 py-4 border border-white rounded-xl text-white font-semibold hover:bg-white hover:text-[#00206A] transition-all duration-300">
              Resume
            </button>

            <a
              href="#contact"
              className="px-8 py-4 bg-red-600 rounded-xl text-white font-semibold hover:bg-red-500 transition-all duration-300"
            >
              Contact
            </a>

          </div>

        </div>

        <div className="flex items-center justify-center lg:justify-center pr-12 lg:pr-20">

          <div className="flex flex-col items-center">

            <div className="relative">

              <div className="w-[240px] h-[240px] rounded-full border-2 border-white/80 flex items-center justify-center">

                <div className="w-[220px] h-[220px] rounded-full border border-white/40 bg-white/10" />

              </div>

            </div>

            <div className="mt-8 px-10 py-4 border border-white/60 rounded-xl backdrop-blur-sm">

              <p className="text-2xl font-bold tracking-wide">
                Rishi Pawar
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
