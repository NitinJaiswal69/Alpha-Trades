import { ArrowRight } from "lucide-react";

const RightSection = ({
  imgUrl,
  productName,
  productDescription,
  learnMore,
}) => (
  <section className="product-row">
    <div className="container">
      <div className="row align-items-center justify-content-center g-5">
        <div className="col-lg-4">
          <div className="product-copy">
            <p className="section-kicker">Alpha product</p>
            <h2 className="section-title h1 mb-3">{productName}</h2>
            <p className="section-copy mb-4">{productDescription}</p>
            <a className="product-link" href={learnMore}>
              Learn more <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="col-lg-6 order-mobile-first">
          <div className="product-visual">
            <img src={imgUrl} alt={`${productName} product preview`} />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default RightSection;
