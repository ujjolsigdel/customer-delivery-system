import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import LoginPage  from "./pages/LoginPage";
import Dashboard  from "./pages/Dashboard";
import Orders     from "./pages/Orders";
import Customers  from "./pages/Customers";
import Products   from "./pages/Products";
import Guarantees from "./pages/Guarantees";
import Reports    from "./pages/Reports";
import AuditTrail from "./pages/AuditTrail";
import MyOrders   from "./pages/MyOrders";
import MySupport  from "./pages/MySupport";

const Unauthorised = () => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", flexDirection: "column", gap: 12 }}>
    <div style={{ fontSize: 48, color: "#e0dfd8" }}>403</div>
    <div style={{ fontSize: 16, fontWeight: 500 }}>Access denied</div>
    <div style={{ fontSize: 13, color: "#73726c" }}>You don't have permission to view this page.</div>
  </div>
);

function AdminRoutes() {
  return (
    <ProtectedRoute role="admin">
      <Layout>
        <Routes>
          <Route path="dashboard"  element={<Dashboard />} />
          <Route path="orders"     element={<Orders />} />
          <Route path="customers"  element={<Customers />} />
          <Route path="products"   element={<Products />} />
          <Route path="guarantees" element={<Guarantees />} />
          <Route path="reports"    element={<Reports />} />
          <Route path="audit"      element={<AuditTrail />} />
          <Route index             element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Layout>
    </ProtectedRoute>
  );
}

function SalesRoutes() {
  return (
    <ProtectedRoute role={["admin", "sales"]}>
      <Layout>
        <Routes>
          <Route path="dashboard"  element={<Dashboard />} />
          <Route path="orders"     element={<Orders />} />
          <Route path="customers"  element={<Customers />} />
          <Route path="products"   element={<Products />} />
          <Route path="guarantees" element={<Guarantees />} />
          <Route index             element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Layout>
    </ProtectedRoute>
  );
}

function PortalRoutes() {
  return (
    <ProtectedRoute role="customer">
      <Layout>
        <Routes>
          <Route path="orders"  element={<MyOrders />} />
          <Route path="support" element={<MySupport />} />
          <Route index          element={<Navigate to="orders" replace />} />
        </Routes>
      </Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login"        element={<LoginPage />} />
          <Route path="/unauthorised" element={<Unauthorised />} />
          <Route path="/admin/*"      element={<AdminRoutes />} />
          <Route path="/sales/*"      element={<SalesRoutes />} />
          <Route path="/portal/*"     element={<PortalRoutes />} />
          <Route path="*"             element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}