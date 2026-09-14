const AuthCard = ({ title, subtitle, children }) => (
  <main className="min-vh-100 d-flex align-items-center bg-light py-5">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <section className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <p className="text-primary fw-semibold small text-uppercase mb-2">Trading platform</p>
              <h1 className="h3 mb-2">{title}</h1>
              {subtitle && <p className="text-secondary mb-4">{subtitle}</p>}
              {children}
            </div>
          </section>
        </div>
      </div>
    </div>
  </main>
);

export default AuthCard;
