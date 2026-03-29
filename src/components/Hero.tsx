import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Pro Fitness Gym Interior"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
        {/* Red accent overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary">
              #1 Rated Gym in Nawabganj, Kanpur
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-5xl sm:text-6xl lg:text-8xl font-bold leading-[0.95] mb-6">
            TRANSFORM
            <br />
            YOUR <span className="text-primary">BODY</span>
            <br />
            TRANSFORM
            <br />
            YOUR <span className="text-primary">LIFE</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
            Kanpur&apos;s premium unisex gym with modern equipment, professional
            trainers, and a clean environment designed for all fitness levels.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#plans"
              className="group bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-md text-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
            >
              Join Now
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#about"
              className="border-2 border-white/30 hover:border-primary text-white px-8 py-4 rounded-md text-lg font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-primary/10"
            >
              Explore More
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 sm:gap-12 mt-12 pt-8 border-t border-white/10">
            {[
              { value: "4.8", label: "Rating" },
              { value: "250+", label: "Reviews" },
              { value: "5+", label: "Years" },
              { value: "1000+", label: "Members" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
