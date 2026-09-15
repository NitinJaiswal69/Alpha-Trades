import {
  BookOpen,
  ChartNoAxesCombined,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
const benefits = [
  [
    ShieldCheck,
    "Security first",
    "Two-step verification keeps access to your account in your hands.",
  ],
  [
    ChartNoAxesCombined,
    "Clarity at a glance",
    "See your funds, holdings, positions, and order history in one focused workspace.",
  ],
  [
    Sparkles,
    "Built to stay calm",
    "Thoughtful interfaces make it easier to concentrate on decisions—not distractions.",
  ],
  [
    BookOpen,
    "Learn as you invest",
    "Explore market concepts and build confidence at your own pace.",
  ],
];
const Stats = () => (
  <section className="section-space bg-white">
    <div className="container">
      <div className="row align-items-end mb-5">
        <div className="col-lg-7">
          <p className="section-kicker">Why Alpha</p>
          <h2 className="section-title mb-0">
            A better home for your financial life.
          </h2>
        </div>
        <div className="col-lg-4 ms-auto">
          <p className="section-copy mb-0">
            Powerful enough for active investors, clear enough for anyone
            starting their first portfolio.
          </p>
        </div>
      </div>
      <div className="row g-3">
        {benefits.map(([Icon, title, copy], index) => (
          <div className="col-md-6 col-xl-3" key={title}>
            <article className={`feature-card fade-up delay-${index % 3}`}>
              <span className="feature-icon mb-4">
                <Icon size={21} />
              </span>
              <h3 className="h5 fw-bold">{title}</h3>
              <p className="section-copy small mb-0">{copy}</p>
            </article>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Stats;
