import { ShieldCheck, Sparkles } from "lucide-react";

const Team = () => (
  <section className="section-space">
    <div className="container">
      <div className="row g-3 mb-5">
        <div className="col-lg-6">
          <article className="content-card">
            <ShieldCheck className="text-primary mb-4" size={24} />
            <h2 className="h3 fw-bold">Our mission</h2>
            <p className="mb-0">
              Make financial tools more approachable by removing unnecessary
              complexity and giving every investor a calmer, clearer way to
              understand their account.
            </p>
          </article>
        </div>
        <div className="col-lg-6">
          <article className="content-card">
            <Sparkles className="text-primary mb-4" size={24} />
            <h2 className="h3 fw-bold">Our vision</h2>
            <p className="mb-0">
              Build a modern investing platform that combines useful
              information, dependable technology, and an experience people
              actually enjoy using.
            </p>
          </article>
        </div>
      </div>
      <div className="text-center mb-4">
        <p className="section-kicker">The people behind Alpha</p>
        <h2 className="section-title">Designed with focus.</h2>
      </div>
      <div className="row justify-content-center g-4">
        <Member
          image="/media/aizen.png"
          name="Sōsuke Aizen"
          role="Founder & Developer"
          copy="Focused on building clear, dependable tools for people navigating financial markets."
        />
        <Member
          image="/media/uraharakisuke.jpg"
          name="Urahara Kisuke"
          role="Co-founder & Developer"
          copy="Dedicated to shaping thoughtful product experiences around the needs of modern investors."
        />
      </div>
    </div>
  </section>
);

const Member = ({ image, name, role, copy }) => (
  <div className="col-md-5">
    <article className="content-card text-center">
      <img className="team-avatar mb-4" src={image} alt={name} />
      <h3 className="h4 fw-bold mb-1">{name}</h3>
      <p className="text-primary small fw-bold mb-3">{role}</p>
      <p className="mb-0">{copy}</p>
    </article>
  </div>
);

export default Team;
