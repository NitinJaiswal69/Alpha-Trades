function Team() {
  return (
    <div className="container ">
      <div className="row justify-content-center text-center mx-4">
        <h1 className=" fw-bold mb-4">People</h1>
      </div>
      <div className="row my-5">
        <div className="col-6 text-center">
          <img
            src="media/aizen.png"
            alt="Aizen"
            width="180"
            height="180"
            className="rounded-circle object-fit-cover border border-3  shadow"
          />
          <h1 className="fs-3 fw-bold mt-4 mb-1">Sōsuke Aizen</h1>
          <h1 className="fs-6 mt-1 text-secondary">Founder & Developer </h1>
          <p
            className="text-secondary lh-lg mx-auto"
            style={{ maxWidth: "400px" }}
          >
            Passionate about technology and financial markets, with a focus on
            creating simple and user-friendly solutions. Works on developing
            innovative features, improving platform performance, and building a
            seamless trading experience for users.
          </p>
        </div>

        <div className="col-6 text-center">
          <img
            src="media/uraharakisuke.jpg"
            alt="Urahara"
            width="180"
            height="180"
            className="rounded-circle object-fit-cover border border-3  shadow"
          />
          <h1 className="fs-3 fw-bold mt-4 mb-1">Urahara Kisuke</h1>
          <h1 className="fs-6 mt-1 text-secondary"> Co-Founder Developer </h1>
          <p
            className="text-secondary lh-lg mx-auto"
            style={{ maxWidth: "400px" }}
          >
            Dedicated to transforming ideas into practical digital experiences.
            Focused on developing efficient solutions, exploring modern
            technologies, and creating a platform that makes trading easier,
            smarter, and more engaging for users.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
