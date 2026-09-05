import { Outlet } from "react-router-dom";

import TopBar from "../../components/TopBar";
import WatchList from "../../components/WatchList";
import { GeneralContextProvider } from "../../components/GeneralContext";

const DashboardLayout = () => {
  return (
    <GeneralContextProvider>
      <div className="min-vh-100 bg-white">

        <TopBar />

        <div className="d-flex">

          <aside
            className="border-end bg-white flex-shrink-0"
            style={{
              width: "28%",
              minHeight: "calc(100vh - 70px)",
            }}
          >
            <WatchList />
          </aside>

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
    </GeneralContextProvider>
  );
};

export default DashboardLayout;