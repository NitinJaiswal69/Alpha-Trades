import { ArrowRight, BookOpen } from "lucide-react";

const Education = () => (
  <section className="section-space bg-white">
    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <div className="education-visual text-center">
            <img
              src="/media/education.svg"
              alt="Financial market education resources"
              className="img-fluid"
              style={{ maxHeight: "330px" }}
            />
          </div>
        </div>
        <div className="col-lg-5">
          <p className="section-kicker">Learn as you invest</p>
          <h2 className="section-title mb-3">
            Build confidence before every decision.
          </h2>
          <p className="section-copy mb-4">
            Explore approachable market education and thoughtful answers for
            your investing questions.
          </p>
          <div className="d-grid gap-3">
            <a
              href="/varsity"
              className="content-card text-decoration-none d-flex align-items-center justify-content-between py-3"
            >
              <span>
                <BookOpen size={18} className="text-primary me-2" />
                <strong>Explore Varsity</strong>
              </span>
              <ArrowRight size={18} className="text-primary" />
            </a>
            <a
              href="/tradingqna"
              className="content-card text-decoration-none d-flex align-items-center justify-content-between py-3"
            >
              <strong>Visit Trading Q&amp;A</strong>
              <ArrowRight size={18} className="text-primary" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Education;
