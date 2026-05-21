import { useState, useEffect } from "react";
import api from "../api/axios";
import { PageHeader, Card, Loading, ErrorMsg } from "../components/UI";

export default function AuditTrail() {
  const [logs, setLogs]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/api/reports/audit")
      .then((r) => setLogs(r.data))
      .catch(() => setError("Failed to load audit trail"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = logs.filter((l) =>
    !search ||
    l.action?.toLowerCase().includes(search.toLowerCase()) ||
    l.userName?.toLowerCase().includes(search.toLowerCase()) ||
    l.entity?.toLowerCase().includes(search.toLowerCase())
  );

  const entityColor = {
    Order:    { bg: "#e6f1fb", color: "#185fa5" },
    Customer: { bg: "#eaf3de", color: "#3b6d11" },
    Product:  { bg: "#faeeda", color: "#854f0b" },
  };

  if (loading) return <Loading />;
  if (error)   return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <PageHeader title="Audit Trail" />
      <div style={{ margin: "20px 0 12px" }}>
        <input
          type="search"
          placeholder="Search by user, action, or entity…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ fontSize: 13, padding: "8px 12px", border: "0.5px solid #c8c7c0", borderRadius: 8, outline: "none", width: 320, fontFamily: "inherit" }}
        />
      </div>
      <Card style={{ padding: 0 }}>
        {filtered.length === 0
          ? <div style={{ padding: 40, textAlign: "center", color: "#73726c", fontSize: 13 }}>No entries found</div>
          : filtered.map((l) => {
              const ec = entityColor[l.entity] || { bg: "#f1efe8", color: "#5f5e5a" };
              return (
                <div key={l._id} style={{ display: "flex", gap: 16, padding: "12px 20px", borderBottom: "0.5px solid #e0dfd8", alignItems: "flex-start", fontSize: 13 }}>
                  <span style={{ color: "#73726c", minWidth: 150, flexShrink: 0, fontSize: 12 }}>{new Date(l.createdAt).toLocaleString()}</span>
                  <span style={{ fontWeight: 500, minWidth: 120, flexShrink: 0 }}>{l.userName}</span>
                  {l.entity && (
                    <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: ec.bg, color: ec.color, fontWeight: 500, flexShrink: 0 }}>{l.entity}</span>
                  )}
                  <span style={{ flex: 1 }}>{l.action}</span>
                  {l.changes && Object.keys(l.changes).length > 0 && (
                    <span style={{ fontSize: 11, color: "#73726c", flexShrink: 0 }}>
                      {Object.entries(l.changes).map(([k, v]) => `${k}: ${v.from} → ${v.to}`).join(", ")}
                    </span>
                  )}
                </div>
              );
            })}
      </Card>
    </div>
  );
}