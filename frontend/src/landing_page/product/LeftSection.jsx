function LeftSection({
  imgUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appleStore,
}) {
  return (
    <div className="container py-5 my-5">
      <div className="row align-items-center justify-content-center g-5">

        {/* Image */}
        <div className="col-md-6 text-center">
          <img
            src={imgUrl}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "450px", width: "100%" }}
          />
        </div>

        {/* Content */}
        <div className="col-md-4">
          <h2 className="fw-bold mb-3">
            {productName}
          </h2>

          <p className="text-secondary mb-4">
            {productDescription}
          </p>

          <div className="d-flex gap-3 mb-4">
            <a
              href={tryDemo}
              className="text-decoration-none fw-semibold"
            >
              Try Demo →
            </a>

            <a
              href={learnMore}
              className="text-decoration-none fw-semibold"
            >
              Learn More →
            </a>
          </div>

          <div className="d-flex gap-2">
            <a href={googlePlay}>
              <img
                src="/media/googlePlayBadge.svg"
                alt="Google Play"
                height="35"
              />
            </a>

            <a href={appleStore}>
              <img
                src="/media/appstoreBadge.svg"
                alt="App Store"
                height="35"
              />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default LeftSection;