import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const getLinkClass = ({ isActive }) =>
    isActive ? "sidebar-link sidebar-link-active" : "sidebar-link";

  const roleNames = {
    ADMIN: "مدير النظام",
    DESIGNER: "المصمم",
    OPERATOR: "مشغل الطباعة",
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div>
        <div className="brand">
          BADEEL<span>ADMIN</span>
        </div>

        <p className="sidebar-caption">
          {roleNames[user?.role] || "لوحة التحكم"}
        </p>
      </div>

      <nav className="sidebar-nav">
        {user?.role === "ADMIN" && (
          <>
            <NavLink to="/users" className={getLinkClass}>
              <span className="sidebar-icon">U</span>
              إدارة المستخدمين
            </NavLink>

            <NavLink to="/admin/library" className={getLinkClass}>
              <span className="sidebar-icon">L</span>
              مكتبة القطع
            </NavLink>
          </>
        )}

        {(user?.role === "ADMIN" ||
          user?.role === "DESIGNER") && (
          <NavLink to="/designer/orders" className={getLinkClass}>
            <span className="sidebar-icon">D</span>
            طلبات التصميم
          </NavLink>
        )}

        {(user?.role === "ADMIN" ||
          user?.role === "OPERATOR") && (
          <NavLink to="/operator/orders" className={getLinkClass}>
            <span className="sidebar-icon">O</span>
            طلبات الطباعة والتجهيز
          </NavLink>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <strong>{user?.name}</strong>
          <span>{roleNames[user?.role]}</span>
        </div>

        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
        >
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;