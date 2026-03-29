"use client";

const plans = [
  {
    name: "Basic",
    price: "799",
    duration: "/month",
    features: [
      "Access to gym floor",
      "Basic equipment usage",
      "Locker room access",
      "Open all 7 days",
      "6 AM – 10:30 PM access",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "1,499",
    duration: "/month",
    features: [
      "Everything in Basic",
      "Cardio zone access",
      "Fitness assessment",
      "Diet consultation",
      "Group training sessions",
      "Progress tracking",
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    price: "2,499",
    duration: "/month",
    features: [
      "Everything in Pro",
      "Personal trainer (1-on-1)",
      "Custom workout plan",
      "Nutrition planning",
      "Priority support",
      "Guest passes (2/month)",
      "Body composition analysis",
    ],
    highlighted: false,
  },
];

export default function Membership() {
  return (
    <section id="plans" className="py-20 lg:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-1 mb-4">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Pricing
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold mb-4">
            MEMBERSHIP <span className="text-primary">PLANS</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Choose the plan that fits your goals. All memberships include access
            to our clean, modern facility 7 days a week.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-primary/20 to-dark-light border-2 border-primary shadow-xl shadow-primary/10"
                  : "bg-dark-light border border-white/5 hover:border-primary/30"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold uppercase mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl text-gray-400">&#8377;</span>
                  <span className="font-[family-name:var(--font-heading)] text-5xl font-bold text-white">
                    {plan.price}
                  </span>
                  <span className="text-gray-400">{plan.duration}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-primary shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3.5 rounded-lg font-semibold uppercase tracking-wider transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-primary hover:bg-primary-dark text-white hover:scale-105"
                    : "bg-white/5 hover:bg-primary text-white border border-white/10 hover:border-primary"
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 mt-8 text-sm">
          * Prices may vary. Contact us for quarterly and annual packages with
          special discounts.
        </p>
      </div>
    </section>
  );
}
