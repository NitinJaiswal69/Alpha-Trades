import { Outlet } from "react-router-dom";

import TopBar from "../../components/TopBar";
import WatchList from "../../components/WatchList";

const DashboardLayout = () => {
  return (
    <div className="min-vh-100 bg-white">

      <TopBar />

      <div className="d-flex">

        {/* WatchList */}
        <aside
          className="border-end bg-white flex-shrink-0"
          style={{
            width: "28%",
            minHeight: "calc(100vh - 70px)",
          }}
        >
          <WatchList />
        </aside>

        {/* Main content */}
        <main
          className="flex-grow-1"
          style={{
            minHeight: "calc(100vh - 70px)",
            padding: "30px 80px",
          }}
        >
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;