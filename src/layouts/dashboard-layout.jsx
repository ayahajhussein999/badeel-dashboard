import { Outlet } from "react-router-dom";

import Sidebar from "../components/sidebar/sidebar";
import Topbar from "../components/topbar/topbar";

function DashboardLayout() {
  return (
    <div className="dashboard-shell">
      <Sidebar />

      <section className="dashboard-main">
        <Topbar />

        <main className="outlet-scroll">
          <div className="page-content">
            <Outlet />
          </div>
        </main>
      </section>
    </div>
  );
}

export default DashboardLayout;
