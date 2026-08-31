import { MoveRight } from "lucide-react";

function Hero() {
  return (
    <div className="container border-bottom ">
      <div className="text-center py-5 my-4 ">

        <h1 className="display-5 fw-bold mb-4">
          Invest Smarter. Trade Better.
        </h1>

        <h3 className="fs-4 fw-normal text-secondary mb-4">
          A simple, powerful and intuitive platform built for modern
          investors.
        </h3>

        <p className="fs-5 text-muted mb-0 mt-4 ">
          Explore our{" "}
          <a
            href="#"
            className="text-decoration-none fw-semibold"
          >
            investment products{" "}
            <MoveRight size={18} className="ms-1" />
          </a>
        </p>

      </div>
    </div>
  );
}

export default Hero;