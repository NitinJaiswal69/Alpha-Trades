import { ArrowRight, CircleHelp, Search } from "lucide-react";

const topics = [
  ["Account & profile", "Manage access, verification, and profile details."],
  ["Orders & trading", "Get help with orders, trades, and positions."],
  ["Funds & payments", "Understand balances, payments, and transfers."],
  ["Technical support", "Troubleshoot an issue with the platform."],
];

const Hero = () => (
  <section className="support-hero">
    <div className="container text-center">
      <span className="hero-pill bg-white text-primary mb-3">
        <CircleHelp size={15} /> Help centre
      </span>
      <h1 className="section-title text-white mb-3">How can we help?</h1>
      <p className="text-white-50 mx-auto mb-0" style={{ maxWidth: "38rem" }}>
        Find an answer, get guidance, or tell us what you need help with.
      </p>
      <div className="input-group support-search">
        <span className="input-group-text bg-white border-0 ps-4">
          <Search size={19} />
        </span>
        <input
          className="form-control"
          placeholder="Search for a topic, issue, or question"
          aria-label="Search support"
        />
        <button className="btn btn-light fw-bold">Search</button>
      </div>
      <div className="row text-start g-3 mt-4">
        {topics.map(([title, copy]) => (
          <div className="col-sm-6 col-lg-3" key={title}>
            <article className="support-topic">
              <h2 className="h6 fw-bold">{title}</h2>
              <p className="small text-white-50 mb-3">{copy}</p>
              <a
                href="#create-ticket"
                className="small fw-bold text-white text-decoration-none"
              >
                Explore <ArrowRight size={15} />
              </a>
            </article>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
