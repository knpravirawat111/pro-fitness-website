import Image from "next/image";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Modern Equipment",
    desc: "State-of-the-art machines and free weights for every muscle group.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Expert Trainers",
    desc: "Certified professionals dedicated to guiding your fitness journey.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Clean Facility",
    desc: "Spotlessly maintained gym with a hygienic, welcoming environment.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Flexible Hours",
    desc: "Open 6:00 AM to 10:30 PM — 7 days a week to fit your schedule.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80"
                alt="Pro Fitness gym training area"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-primary rounded-2xl p-6 shadow-2xl hidden sm:block">
              <div className="font-[family-name:var(--font-heading)] text-4xl font-bold">
                5+
              </div>
              <div className="text-sm uppercase tracking-wider">
                Years of
                <br />
                Excellence
              </div>
            </div>
            {/* Accent border */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/30 rounded-2xl -z-10" />
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-1 mb-4">
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                About Us
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold mb-6">
              MORE THAN JUST
              <br />A <span className="text-primary">GYM</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              At <strong className="text-white">Pro Fitness</strong>, we believe
              fitness is for everyone. Located in the heart of Nawabganj, Kanpur,
              our unisex gym provides a clean, spacious, and motivating
              environment equipped with modern machines and free weights.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Whether you&apos;re a beginner taking your first steps or an
              experienced athlete pushing limits, our professional trainers are
              here to guide you every step of the way. Join the community that
              over 1,000 members trust for their fitness journey.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="flex items-start gap-3 bg-dark-light rounded-xl p-4 hover:bg-dark-lighter transition-colors duration-300"
                >
                  <div className="text-primary mt-0.5 shrink-0">{f.icon}</div>
                  <div>
                    <h3 className="font-semibold mb-1">{f.title}</h3>
                    <p className="text-sm text-gray-400">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
