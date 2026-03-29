import Image from "next/image";

const services = [
  {
    title: "Weight Training",
    desc: "Build strength and muscle with our extensive range of free weights, dumbbells, barbells, and resistance machines for all levels.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80",
  },
  {
    title: "Cardio Training",
    desc: "Boost endurance and burn calories with treadmills, ellipticals, stationary bikes, and rowing machines in our dedicated cardio zone.",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80",
  },
  {
    title: "Personal Training",
    desc: "Get one-on-one attention from certified trainers who create custom workout plans tailored to your goals and fitness level.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
  },
  {
    title: "Fitness Coaching",
    desc: "Receive expert guidance on nutrition, form correction, workout programming, and lifestyle changes for long-term results.",
    image:
      "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-dark-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-1 mb-4">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Our Services
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold mb-4">
            WHAT WE <span className="text-primary">OFFER</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Comprehensive training programs and facilities designed to help you
            achieve your fitness goals, no matter where you are in your journey.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group relative bg-dark rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
                {/* Number badge */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-primary/90 rounded-full flex items-center justify-center font-[family-name:var(--font-heading)] font-bold text-lg">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
