import { ArrowRight } from "lucide-react";

const LeftSection = ({
  imgUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appleStore,
}) => (
  <section className="product-row">
    <div className="container">
      <div className="row align-items-center justify-content-center g-5">
        <div className="col-lg-6">
          <div className="product-visual">
            <img src={imgUrl} alt={`${productName} product preview`} />
          </div>
        </div>
        <div className="col-lg-4">
          <div className="product-copy">
            <p className="section-kicker">Alpha product</p>
            <h2 className="section-title h1 mb-3">{productName}</h2>
            <p className="section-copy mb-4">{productDescription}</p>
            <div className="d-flex flex-wrap gap-3 mb-4">
              {tryDemo && (
                <a className="product-link" href={tryDemo}>
                  Try demo <ArrowRight size={16} />
                </a>
              )}
              <a className="product-link" href={learnMore}>
                Learn more <ArrowRight size={16} />
              </a>
            </div>
            {googlePlay && (
              <div className="d-flex gap-2">
                <a href={googlePlay}>
                  <img
                    src="/media/googlePlayBadge.svg"
                    alt="Get it on Google Play"
                    height="36"
                  />
                </a>
                <a href={appleStore}>
                  <img
                    src="/media/appstoreBadge.svg"
                    alt="Download on the App Store"
                    height="36"
                  />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default LeftSection;
