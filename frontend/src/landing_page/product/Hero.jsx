import { Layers3 } from "lucide-react";

const Hero = () => (
  <section className="content-hero">
    <div className="container">
      <span className="hero-pill mb-3">
        <Layers3 size={15} /> Alpha products
      </span>
      <h1 className="section-title mb-4">
        Everything you need, without the clutter.
      </h1>
      <p className="content-hero-copy">
        Trade, invest, learn, and understand your portfolio with a connected set
        of products designed to work beautifully together.
      </p>
    </div>
  </section>
);

export default Hero;
