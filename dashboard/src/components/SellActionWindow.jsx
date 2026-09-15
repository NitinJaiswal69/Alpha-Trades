import { LoaderCircle, X } from "lucide-react";
import { useContext, useState } from "react";
import api from "../../api/api";
import GeneralContext from "./GeneralContext";

const SellActionWindow = ({ uid, initialPrice }) => {
  const { closeSellWindow } = useContext(GeneralContext);
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(Number(initialPrice) || 0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const total = Number(qty || 0) * Number(price || 0);

  const submit = async () => {
    if (!Number(qty) || !Number(price) || Number(qty) < 0 || Number(price) < 0) {
      setError("Enter a valid quantity and price.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      await api.post("/orders/newOrder", { name: uid, qty: Number(qty), price: Number(price), mode: "SELL" });
      closeSellWindow();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to place sell order.");
    } finally {
      setLoading(false);
    }
  };

  return <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center modal-backdrop-custom" style={{ zIndex: 9999 }} role="dialog" aria-modal="true" aria-label={`Sell ${uid}`}><section className="trade-modal"><div className="d-flex align-items-start justify-content-between mb-4"><div><span className="badge-soft-danger">SELL</span><h2 className="h4 fw-bold mt-2 mb-1">Sell {uid}</h2><p className="small text-secondary mb-0">Review quantity and price before submitting.</p></div><button type="button" className="btn btn-light rounded-circle" onClick={closeSellWindow} aria-label="Close"><X size={18} /></button></div>{error && <div className="alert alert-danger py-2">{error}</div>}<div className="row g-3"><div className="col-6"><label className="form-label small fw-bold">Quantity</label><input className="form-control" type="number" min="1" value={qty} onChange={(event) => setQty(event.target.value)} /></div><div className="col-6"><label className="form-label small fw-bold">Price</label><input className="form-control" type="number" min="0.01" step="0.05" value={price} onChange={(event) => setPrice(event.target.value)} /></div></div><div className="d-flex justify-content-between align-items-center rounded-3 bg-light p-3 mt-4"><span className="small text-secondary">Estimated proceeds</span><strong>₹{total.toFixed(2)}</strong></div><div className="d-flex gap-2 mt-4"><button type="button" className="btn btn-trade-sell text-white flex-grow-1" onClick={submit} disabled={loading}>{loading && <LoaderCircle size={16} className="spin me-2" />}Place sell order</button><button type="button" className="btn btn-light border" onClick={closeSellWindow}>Cancel</button></div></section></div>;
};

export default SellActionWindow;
