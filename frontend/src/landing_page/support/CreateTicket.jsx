function CreateTicket() {
  return (
    <div id="create-ticket" className="container py-5 my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          {/* Heading */}
          <div className="text-center mb-5">
            <h1 className="display-6 fw-bold mb-3">
              Create a Support Ticket
            </h1>

            <p className="text-secondary fs-5">
              Tell us what you need help with and our support team will get back
              to you.
            </p>
          </div>

          {/* Ticket Form */}
          <div className="border rounded-3 p-4 p-md-5">

            {/* Issue Type */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Issue Type <span className="text-danger">*</span>
              </label>

              <select className="form-select" required>
                <option value="" disabled>
                  Select an issue
                </option>

                <option value="account">Account & Login</option>
                <option value="trading">Orders & Trading</option>
                <option value="payments">Payments & Withdrawals</option>
                <option value="portfolio">Portfolio</option>
                <option value="technical">Technical Issue</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Subject */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Subject <span className="text-danger">*</span>
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Briefly describe your issue"
                required
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Description <span className="text-danger">*</span>
              </label>

              <textarea
                className="form-control"
                rows="5"
                placeholder="Explain your issue in detail..."
                required
              ></textarea>
            </div>

            {/* Security Note */}
            <div className="bg-light rounded-3 p-3 mb-4">
              <small className="text-muted">
                <strong>Important:</strong> After submitting your ticket,
                you will receive a unique Ticket ID and password. Keep
                these details safe and do not share your password with
                anyone.
              </small>
            </div>

            {/* Buttons */}
            <div className="d-flex gap-3 flex-wrap">
              <button
                type="submit"
                className="btn btn-primary px-4 py-2"
              >
                Submit Ticket
              </button>

              <button
                type="button"
                className="btn btn-outline-primary px-4 py-2"
              >
                View Tickets
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;