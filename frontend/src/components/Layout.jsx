import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navConfig = {
  admin: [
    { to: "/admin/dashboard",  label: "Dashboard" },
    { to: "/admin/orders",     label: "Orders" },
    { to: "/admin/customers",  label: "Customers" },
    { to: "/admin/products",   label: "Products & Services" },
    { to: "/admin/guarantees", label: "Guarantees" },
    { to: "/admin/reports",    label: "Reports" },
    { to: "/admin/audit",      label: "Audit Trail" },
  ],
  sales: [
    { to: "/sales/dashboard",  label: "Dashboard" },
    { to: "/sales/orders",     label: "Orders" },
    { to: "/sales/customers",  label: "Customers" },
    { to: "/sales/products",   label: "Products & Services" },
    { to: "/sales/guarantees", label: "Guarantees" },
  ],
  customer: [
    { to: "/portal/orders",  label: "My Orders" },
    { to: "/portal/support", label: "Support & Guarantee" },
  ],
};

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = navConfig[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={s.shell}>
      <aside style={s.sidebar}>
        <div style={s.brand}>
          <div style={s.brandName}>Funlus</div>
          <div style={s.brandSub}>Customer Delivery System</div>
        </div>
        <nav style={s.nav}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              style={({ isActive }) => ({
                ...s.link,
                ...(isActive ? s.linkActive : {}),
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div style={s.footer}>
          <div style={s.userName}>{user?.name}</div>
          <div style={s.userRole}>{user?.role}</div>
          <button style={s.logoutBtn} onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>
      <main style={s.main}>{children}</main>
    </div>
  );
}

const s = {
  shell:     { display: "flex", minHeight: "100vh", background: "#f5f5f3" },
  sidebar:   { width: 210, background: "#fff", borderRight: "0.5px solid #e0dfd8", display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh" },
  brand:     { padding: "20px 20px 16px", borderBottom: "0.5px solid #e0dfd8" },
  brandName: { fontSize: 15, fontWeight: 500 },
  brandSub:  { fontSize: 11, color: "#73726c", marginTop: 2 },
  nav:       { flex: 1, padding: "8px 0", overflowY: "auto" },
  link:      { display: "block", padding: "9px 20px", fontSize: 13, color: "#73726c", textDecoration: "none", borderLeft: "2px solid transparent" },
  linkActive:{ color: "#1a1a18", borderLeft: "2px solid #3266ad", background: "#f5f5f3", fontWeight: 500 },
  footer:    { padding: 16, borderTop: "0.5px solid #e0dfd8" },
  userName:  { fontSize: 13, fontWeight: 500 },
  userRole:  { fontSize: 11, color: "#73726c", marginTop: 2, textTransform: "capitalize" },
  logoutBtn: { marginTop: 10, width: "100%", padding: "7px 0", fontSize: 12, border: "0.5px solid #c8c7c0", borderRadius: 6, background: "transparent", cursor: "pointer", color: "#73726c" },
  main:      { flex: 1, overflowY: "auto" },
};