import { CircleCheck } from "lucide-react";

const Hero = () => (
  <section className="content-hero">
    <div className="container">
      <span className="hero-pill mb-3">
        <CircleCheck size={15} /> Built for clarity
      </span>
      <h1 className="section-title mx-auto mb-4" style={{ maxWidth: "14ch" }}>
        Investing should feel clear, not complicated.
      </h1>
      <p className="content-hero-copy">
        Alpha brings portfolio visibility, practical trading tools, and
        thoughtful security together in a simple experience built around better
        decisions.
      </p>
    </div>
  </section>
);

export default Hero;
