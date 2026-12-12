import {
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";

import OperatorOrdersPage from "./pages/operator/operator-orders-page";
import { useAuth } from "./context/auth-context";
import DesignerOrdersPage from "./pages/designer/designer-orders-page";
import DesignerOrderDetailsPage from "./pages/designer/designer-order-details-page";
import DashboardLayout from "./layouts/dashboard-layout";
import LoginPage from "./pages/auth/login-page";
import UsersPage from "./pages/users/users-page";
import OperatorOrderDetailsPage from "./pages/operator/operator-order-details-page";
import AdminLibraryPage from "./pages/admin/admin-library-page";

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
    return <Navigate to={getHomePath(user?.role)} replace />;
  }

  return <Outlet />;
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
            element={<Navigate to={getHomePath(user?.role)} replace />}
          />

          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route path="/users" element={<UsersPage />} />
            <Route
  path="/admin/library"
  element={<AdminLibraryPage />}
/>
          </Route>

         
          <Route
            element={
              <ProtectedRoute allowedRoles={["ADMIN", "DESIGNER"]} />
            }
          >
            <Route
              path="/designer/orders"
              element={<DesignerOrdersPage />}
            />

            <Route
              path="/designer/orders/:id"
              element={<DesignerOrderDetailsPage />}
            />
          </Route>

<Route
  element={
    <ProtectedRoute allowedRoles={["ADMIN", "OPERATOR"]} />
  }
>
  <Route
    path="/operator/orders"
    element={<OperatorOrdersPage />}
  />

  <Route
    path="/operator/orders/:id"
    element={<OperatorOrderDetailsPage />}
  />
</Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;