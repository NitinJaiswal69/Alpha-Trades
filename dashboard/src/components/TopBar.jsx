import Menu from "./Menu";

const TopBar = () => {
  return (
    <div className="d-flex align-items-center bg-white border-bottom">

      {/* Left - Market Indices */}
      <div
        className="d-flex align-items-center flex-shrink-0 border-end"
        style={{
          width: "28%",
          height: "68px",
        }}
      >
        <div className="d-flex align-items-center px-4 gap-4">

          <div className="d-flex align-items-center gap-3">
            <span className="text-secondary small">NIFTY 50</span>
            <span className="text-danger small">100.2</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <span className="text-secondary small">SENSEX</span>
            <span className="text-danger small">100.2</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <span className="text-secondary small">BANK NIFTY</span>
            <span className="text-success small">100.2</span>
          </div>

        </div>
      </div>

      {/* Right section */}
      <div className="flex-grow-1 d-flex align-items-center">

        {/* Logo - LEFT */}
        <a href="/" className="ms-4">
          <img
            src="/media/logo.png"
            alt="Logo"
            width="80"
            height="50"
            className="img-fluid"
          />
        </a>

        {/* Navigation - RIGHT */}
        <div className="ms-auto me-4">
          <Menu />
        </div>

      </div>

    </div>
  );
};

export default TopBar;