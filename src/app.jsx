import {
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import OperatorOrdersPage from "./pages/operator-orders-page";
import { useAuth } from "./context/auth-context";
import DesignerOrdersPage from "./pages/designer/designer-orders-page";
import DashboardLayout from "./layouts/dashboard-layout";
import LoginPage from "./pages/auth/login-page";
import UsersPage from "./pages/users/users-page";

function getHomePath(role) {
  switch (role) {
    case "ADMIN":
      return "/users";
    case "DESIGNER":
      return "/designer/orders";
    case "OPERATOR":
      return "/operator/orders";
    default:
      return "/login";
  }
}

function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return (
      <Navigate to={getHomePath(user?.role)} replace />
    );
  }

  return <Outlet />;
}

function RolePlaceholder({ title, description }) {
  return (
    <div>
      <h1>{title}</h1>
      <p>{description}</p>
      <p>سيتم تجهيز هذه الصفحة وربطها بالـ API في الخطوة التالية.</p>
    </div>
  );
}

function App() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <p>جارٍ التحقق من الحساب...</p>;
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to={getHomePath(user?.role)} replace />
          ) : (
            <LoginPage />
          )
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route
            path="/"
            element={
              <Navigate
                to={getHomePath(user?.role)}
                replace
              />
            }
          />

          {/* ADMIN */}
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route path="/users" element={<UsersPage />} />
          </Route>

          {/* DESIGNER */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "DESIGNER"]} />
            }
          >
            <Route
              path="/designer/orders"
              element={
                <DesignerOrdersPage/>
              }
            />
          </Route>

          {/* OPERATOR */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "OPERATOR"]} />
            }
          >
            <Route
  path="/operator/orders"
  element={<OperatorOrdersPage />}
/>
          </Route>
          
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;