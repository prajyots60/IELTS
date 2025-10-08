import React from "react";

type Testimonial = {
  id: string;
  quote: string;
  name: string;
  location: string;
  score: string;
};

const testimonials: Testimonial[] = [
  {
    id: "ananya",
    quote:
      "The AI speaking reports highlighted micro pauses I never noticed. My fluency jumped a whole band within six weeks!",
    name: "Ananya Rao",
    location: "Bangalore, India",
    score: "Band 8.0",
  },
  {
    id: "prajyot",
    quote:
      "Weekly mock tests felt exactly like the real exam. The mentors drilled in strategies tailored to my weak spots.",
    name: "Prajyot Shinde",
    location: "Mumbai, India",
    score: "Band 7.0",
  },
  {
    id: "tejas",
    quote:
      "Loved the late-night speaking labs. Flexible timings let me balance work and prep effortlessly.",
    name: "Tejas Patil",
    location: "Dubai, UAE",
    score: "Band 8.5",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge bg-white/10 text-white fw-semibold rounded-pill px-3 py-2">
            Proven outcomes
          </span>
          <h2 className="display-5 fw-bold text-white mt-3">
            What our alumni say
          </h2>
          <p
            className="lead text-white/70 mx-auto"
            style={{ maxWidth: "680px" }}
          >
            Thousands of achievers across 27 countries rely on our blended
            coaching, AI diagnostics, and human mentorship to secure their dream
            band scores.
          </p>
        </div>

        <div className="row g-4 g-xl-5">
          {testimonials.map(({ id, quote, name, location, score }) => (
            <div className="col-md-6 col-xl-4" key={id}>
              <article
                className="glass-card h-100 p-4 p-lg-5 d-flex flex-column gap-4"
                aria-label={`Testimonial from ${name}`}
              >
                <blockquote className="fs-5 text-white/80 mb-0">
                  “{quote}”
                </blockquote>
                <footer className="mt-auto">
                  <p className="fw-semibold mb-0 text-white">{name}</p>
                  <small className="text-white/60 d-block">{location}</small>
                  <span className="badge bg-gradient-to-r from-emerald-400 to-sky-400 text-slate-950 fw-semibold mt-3">
                    {score}
                  </span>
                </footer>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
