import Menu from "./Menu";

const TopBar = () => (
  <header className="dashboard-topbar">
    <div className="h-100 px-3 px-md-4 d-flex align-items-center gap-4">
      <a href="/" className="dashboard-brand d-flex align-items-center gap-2"><span className="dashboard-brand-mark">A</span> Alpha</a>
      <div className="market-ticker d-none d-xl-flex gap-4 border-start ps-4">
        <span><strong>NIFTY 50</strong><span className="negative">22,124.65 −0.24%</span></span>
        <span><strong>SENSEX</strong><span className="positive">72,526.64 +0.18%</span></span>
      </div>
      <div className="ms-auto"><Menu /></div>
    </div>
  </header>
);

export default TopBar;
