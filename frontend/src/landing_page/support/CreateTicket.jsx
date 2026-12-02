import { Send } from "lucide-react";

const CreateTicket = () => (
  <section id="create-ticket" className="section-space">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-4">
            <p className="section-kicker">Contact support</p>
            <h2 className="section-title mb-3">Create a support ticket.</h2>
            <p className="section-copy">
              Tell us what is happening and include enough detail for the
              support team to help.
            </p>
          </div>
          <form className="ticket-card">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Issue type</label>
                <select className="form-select" defaultValue="" required>
                  <option value="" disabled>
                    Select an issue
                  </option>
                  <option>Account &amp; login</option>
                  <option>Orders &amp; trading</option>
                  <option>Funds &amp; payments</option>
                  <option>Portfolio</option>
                  <option>Technical issue</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Subject</label>
                <input
                  className="form-control"
                  placeholder="Briefly describe your issue"
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control"
                  placeholder="Explain your issue in detail"
                  required
                />
              </div>
            </div>
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mt-4 pt-3 border-top">
              <small className="text-secondary">
                Never include your password in a support request.
              </small>
              <button
                className="btn btn-primary auth-submit px-4"
                type="button"
              >
                <Send size={16} className="me-2" />
                Submit ticket
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default CreateTicket;
