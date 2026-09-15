import { Outlet } from "react-router-dom";
import TopBar from "../../components/TopBar";
import WatchList from "../../components/WatchList";
import { GeneralContextProvider } from "../../components/GeneralContext";
const DashboardLayout = () => (
  <GeneralContextProvider>
    <div className="dashboard-shell">
      <TopBar />
      <div className="dashboard-grid">
        <aside className="dashboard-sidebar">
          <WatchList />
        </aside>
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  </GeneralContextProvider>
);
export default DashboardLayout;
