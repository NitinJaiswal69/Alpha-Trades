import React from "react";

function OpenAccount() {
  return (
    <section className="container my-5 py-5 text-center">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <h2 className="display-6 fw-bold text-dark mb-3">
            Open a Alpha account
          </h2>
          <p className="text-secondary fs-6 mb-4">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
            F&amp;O trades.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-lg px-4 py-2.5 fw-semibold shadow-sm"
          >
            Signup Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;