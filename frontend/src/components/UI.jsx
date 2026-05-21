const deliveryColors = {
    processing:   { bg: "#faeeda", color: "#854f0b" },
    "in transit": { bg: "#e6f1fb", color: "#185fa5" },
    delivered:    { bg: "#eaf3de", color: "#3b6d11" },
    cancelled:    { bg: "#fcebeb", color: "#a32d2d" },
  };
  const billingColors = {
    pending:  { bg: "#faeeda", color: "#854f0b" },
    invoiced: { bg: "#e6f1fb", color: "#185fa5" },
    paid:     { bg: "#eaf3de", color: "#3b6d11" },
    overdue:  { bg: "#fcebeb", color: "#a32d2d" },
  };
  
  export function DeliveryBadge({ status }) {
    const c = deliveryColors[status] || { bg: "#f1efe8", color: "#5f5e5a" };
    return <span style={{ ...bs.badge, background: c.bg, color: c.color }}>{status}</span>;
  }
  
  export function BillingBadge({ status }) {
    const c = billingColors[status] || { bg: "#f1efe8", color: "#5f5e5a" };
    return <span style={{ ...bs.badge, background: c.bg, color: c.color }}>{status}</span>;
  }
  
  export function StatusBadge({ active }) {
    return active
      ? <span style={{ ...bs.badge, background: "#eaf3de", color: "#3b6d11" }}>active</span>
      : <span style={{ ...bs.badge, background: "#f1efe8", color: "#5f5e5a" }}>inactive</span>;
  }
  
  export function PageHeader({ title, action }) {
    return (
      <div style={bs.header}>
        <h1 style={bs.h1}>{title}</h1>
        {action}
      </div>
    );
  }
  
  export function Card({ children, style }) {
    return <div style={{ ...bs.card, ...style }}>{children}</div>;
  }
  
  export function Table({ cols, rows, emptyMsg = "No data" }) {
    return (
      <div style={{ overflowX: "auto" }}>
        <table style={bs.table}>
          <thead>
            <tr>{cols.map((c) => <th key={c} style={bs.th}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.length === 0
              ? <tr><td colSpan={cols.length} style={{ ...bs.td, textAlign: "center", color: "#73726c", padding: 32 }}>{emptyMsg}</td></tr>
              : rows}
          </tbody>
        </table>
      </div>
    );
  }
  
  export function Modal({ title, onClose, children }) {
    return (
      <div style={bs.overlay} onClick={onClose}>
        <div style={bs.modal} onClick={(e) => e.stopPropagation()}>
          <div style={bs.modalHeader}>
            <span style={{ fontWeight: 500, fontSize: 15 }}>{title}</span>
            <button style={bs.closeBtn} onClick={onClose}>✕</button>
          </div>
          <div style={{ padding: "0 24px 24px" }}>{children}</div>
        </div>
      </div>
    );
  }
  
  export function Field({ label, children }) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label style={{ fontSize: 12, color: "#73726c" }}>{label}</label>
        {children}
      </div>
    );
  }
  
  export function Btn({ children, onClick, variant = "default", size = "md", disabled, type = "button" }) {
    const v = {
      default: { background: "#fff", color: "#1a1a18", border: "0.5px solid #c8c7c0" },
      primary: { background: "#3266ad", color: "#fff", border: "0.5px solid #3266ad" },
      danger:  { background: "#fff", color: "#a32d2d", border: "0.5px solid #f09595" },
    }[variant];
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={{ ...bs.btn, ...v, ...(size === "sm" ? { padding: "5px 10px", fontSize: 12 } : {}) }}
      >
        {children}
      </button>
    );
  }
  
  export function MetricCard({ label, value, sub }) {
    return (
      <div style={bs.metric}>
        <div style={{ fontSize: 12, color: "#73726c", marginBottom: 6 }}>{label}</div>
        <div style={{ fontSize: 24, fontWeight: 500 }}>{value}</div>
        {sub && <div style={{ fontSize: 11, color: "#73726c", marginTop: 2 }}>{sub}</div>}
      </div>
    );
  }
  
  export function Loading() {
    return <div style={{ padding: 48, textAlign: "center", color: "#73726c", fontSize: 13 }}>Loading…</div>;
  }
  
  export function ErrorMsg({ msg }) {
    return (
      <div style={{ margin: 24, padding: "12px 16px", background: "#fcebeb", color: "#a32d2d", borderRadius: 8, fontSize: 13 }}>
        {msg}
      </div>
    );
  }
  
  const bs = {
    badge:       { display: "inline-block", fontSize: 11, padding: "2px 8px", borderRadius: 10, fontWeight: 500 },
    header:      { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 28px 0" },
    h1:          { fontSize: 20, fontWeight: 500 },
    card:        { background: "#fff", border: "0.5px solid #e0dfd8", borderRadius: 12, padding: "16px 20px", marginBottom: 16 },
    table:       { width: "100%", borderCollapse: "collapse", fontSize: 13 },
    th:          { textAlign: "left", fontWeight: 500, color: "#73726c", fontSize: 11, padding: "8px 12px", borderBottom: "0.5px solid #e0dfd8", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" },
    td:          { padding: "10px 12px", borderBottom: "0.5px solid #e0dfd8", verticalAlign: "middle" },
    overlay:     { position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 },
    modal:       { background: "#fff", borderRadius: 12, width: "100%", maxWidth: 560, maxHeight: "90vh", overflowY: "auto", border: "0.5px solid #e0dfd8" },
    modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "0.5px solid #e0dfd8" },
    closeBtn:    { background: "none", border: "none", cursor: "pointer", fontSize: 14, color: "#73726c", padding: 4 },
    btn:         { display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", fontSize: 13, borderRadius: 8, cursor: "pointer", fontFamily: "inherit" },
    metric:      { background: "#f5f5f3", borderRadius: 8, padding: "14px 16px" },
  };