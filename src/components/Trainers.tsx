import Image from "next/image";

const trainers = [
  {
    name: "Coach Tabish",
    role: "Head Trainer & Strength Coach",
    desc: "Specializing in strength training and muscle building with years of experience coaching athletes of all levels.",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80",
    socials: { instagram: "#", facebook: "#" },
  },
  {
    name: "Rahul Sharma",
    role: "Fitness Coach & Nutritionist",
    desc: "Certified fitness coach focused on body transformation, weight management, and personalized nutrition plans.",
    image:
      "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=400&q=80",
    socials: { instagram: "#", facebook: "#" },
  },
  {
    name: "Priya Singh",
    role: "Cardio & HIIT Specialist",
    desc: "Expert in high-intensity training and cardio programs designed to boost endurance and accelerate fat loss.",
    image:
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80",
    socials: { instagram: "#", facebook: "#" },
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-20 lg:py-28 bg-dark-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-1 mb-4">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Our Team
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold mb-4">
            EXPERT <span className="text-primary">TRAINERS</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Our certified trainers are passionate about helping you reach your
            goals with personalized guidance and unwavering support.
          </p>
        </div>

        {/* Trainer Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="group bg-dark rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />

                {/* Social links overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <a
                    href={trainer.socials.instagram}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                    aria-label={`${trainer.name} Instagram`}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                  <a
                    href={trainer.socials.facebook}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                    aria-label={`${trainer.name} Facebook`}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-1">
                  {trainer.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-3">
                  {trainer.role}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {trainer.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
