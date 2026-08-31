import { NavLink } from "react-router-dom";

const Orders = () => {
  return (
    <div className="container-fluid">

      <div className="mb-4">
        <h3 className="fw-normal mb-1">Orders</h3>
        <p className="text-secondary mb-0">
          Your orders for today
        </p>
      </div>

      <div className="border rounded bg-white d-flex flex-column align-items-center justify-content-center text-center py-5">
        <p className="text-secondary mb-3">
          You haven't placed any orders today
        </p>

        <NavLink
          to="/"
          className="btn btn-primary px-4"
        >
          Get started
        </NavLink>
      </div>

    </div>
  );
};

export default Orders;