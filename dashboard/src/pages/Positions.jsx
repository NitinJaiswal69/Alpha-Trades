import {useEffect, useState} from "react";
import axios from "axios";
// import { positions } from "../../data/data";
const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3002/positions/allPositions")
    .then((response) => {
      setAllPositions(response.data);
    })
    .catch((error) => {
      console.error("Error fetching positions:", error);
    });
  }, [])

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h3 className="fw-normal mb-1">Positions ({allPositions.length})</h3>
        <p className="text-secondary mb-0">Your open trading positions</p>
      </div>
      <div
        className="border rounded bg-white"
        style={{ maxHeight: "500px", overflowY: "auto", overflowX: "auto" }}
      >
        <table className="table table-hover align-middle mb-0">
          <thead
            className="table-light"
            style={{ position: "sticky", top: 0, zIndex: 2 }}
          >
            <tr>
              <th>Product</th> <th>Instrument</th> <th>Qty.</th> <th>Avg.</th>
              <th>LTP</th> <th>P&L</th> <th>Chg.</th>
            </tr>
          </thead>

          <tbody>
            {allPositions.map((position, index) => {
              const pnl = (position.price - position.avg) * position.qty;
              const pnlClass = pnl >= 0 ? "text-success" : "text-danger";
              const dayClass = position.isLoss ? "text-danger" : "text-success";
              return (
                <tr key={index}>
                  <td>
                    <span className="badge bg-light text-dark fw-normal">
                      {position.product}
                    </span>
                  </td>

                  <td className="fw-medium"> {position.name} </td>
                  <td> {position.qty} </td>
                  <td> ₹{position.avg.toFixed(2)} </td>
                  <td> ₹{position.price.toFixed(2)} </td>
                  <td className={pnlClass}> ₹{pnl.toFixed(2)} </td>

                  <td className={dayClass}> {position.day} </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Positions;
