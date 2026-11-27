const REVIEWS = [
  {
    name: "Sarah M.",
    text: "The Chicken Shawarma Bowl is unreal. I drive 20 minutes every Friday just for it. The garlic sauce is perfect.",
    rating: 5,
  },
  {
    name: "Marcus T.",
    text: "Best loaded fries in the city, hands down. The chicken, the sauce, the seasoning — everything hits.",
    rating: 5,
  },
  {
    name: "Jasmine K.",
    text: "Ordered catering for our office. Everyone raved about the Loaded Churros. Booking again for next month.",
    rating: 5,
  },
  {
    name: "Devon R.",
    text: "The Shawarma Wrap + a soft drink combo is my whole personality now. Truck is always clean, staff is friendly.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 px-6 max-w-7xl mx-auto">
      {/* NEW SCRIPT FONT, ORANGE */}
      <p className="font-script text-kiks-orange text-3xl mb-3 transform -rotate-2">
        What They Say
      </p>
      <h2 className="font-heading uppercase text-[clamp(40px,7vw,108px)] leading-[0.98] mb-12">
        Loved by the <span className="font-script text-kiks-orange text-[clamp(40px,7vw,108px)] normal-case transform inline-block -rotate-2">streets.</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        {REVIEWS.map((r, i) => (
          <div
            key={i}
            className="bg-brand-card border-2 border-white/10 rounded-2xl p-8 hover:border-brand-orange transition-colors"
          >
            <div className="flex gap-1 mb-4 text-brand-orange">
              {"★".repeat(r.rating)}
            </div>
            <p
              className="text-[15px] leading-[1.7] mb-6"
              style={{ color: "rgba(247,243,234,0.85)" }}
            >
              "{r.text}"
            </p>
            {/* NEW SCRIPT FONT, ORANGE */}
            <div className="font-script text-2xl text-kiks-orange">
              — {r.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}