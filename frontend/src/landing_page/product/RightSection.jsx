function RightSection({
  imgUrl,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container py-5 my-5">
      <div className="row align-items-center justify-content-center g-5">

        {/* Content */}
        <div className="col-md-4">
          <h2 className="fw-bold mb-3">
            {productName}
          </h2>

          <p className="text-secondary mb-4">
            {productDescription}
          </p>

          <a
            href={learnMore}
            className="text-decoration-none fw-semibold"
          >
            Learn More →
          </a>
        </div>

        {/* Image */}
        <div className="col-md-6 text-center">
          <img
            src={imgUrl}
            alt={productName}
            className="img-fluid"
            style={{
              maxWidth: "450px",
              width: "100%",
            }}
          />
        </div>

      </div>
    </div>
  );
}

export default RightSection;