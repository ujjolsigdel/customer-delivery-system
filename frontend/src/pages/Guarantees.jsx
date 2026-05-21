import { useState, useEffect } from "react";
import api from "../api/axios";
import { PageHeader, Card, Table, Loading, ErrorMsg } from "../components/UI";

export default function Guarantees() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState("");

  useEffect(() => {
    api.get("/api/orders")
      .then((r) => setOrders(r.data.filter((o) => o.guarantee?.startDate)))
      .catch(() => setError("Failed to load guarantees"))
      .finally(() => setLoading(false));
  }, []);

  const isExpired = (date) => date && new Date(date) < new Date();
  const td = { padding: "10px 12px", borderBottom: "0.5px solid #e0dfd8", fontSize: 13, verticalAlign: "middle" };

  if (loading) return <Loading />;
  if (error)   return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <PageHeader title="Guarantees & Support" />
      <div style={{ marginTop: 20 }}>
        <Card style={{ padding: 0 }}>
          <Table
            cols={["Order", "Customer", "Guarantee start", "Guarantee end", "Length", "Support type", "Level", "Sub. end", "Status"]}
            emptyMsg="No guarantees recorded yet"
            rows={orders.map((o) => {
              const g = o.guarantee;
              const expired = isExpired(g.endDate);
              return (
                <tr key={o._id}>
                  <td style={td}>{o.orderId}</td>
                  <td style={td}>{o.customer?.name || "—"}</td>
                  <td style={td}>{g.startDate ? new Date(g.startDate).toLocaleDateString() : "—"}</td>
                  <td style={td}>{g.endDate   ? new Date(g.endDate).toLocaleDateString()   : "—"}</td>
                  <td style={td}>{g.lengthMonths} mo</td>
                  <td style={td}>{g.supportPackageType}</td>
                  <td style={td}>
                    <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: "#e6f1fb", color: "#185fa5", fontWeight: 500 }}>
                      {g.supportLevel}
                    </span>
                  </td>
                  <td style={td}>{g.supportSubscriptionEnd ? new Date(g.supportSubscriptionEnd).toLocaleDateString() : "—"}</td>
                  <td style={td}>
                    <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, fontWeight: 500, background: expired ? "#fcebeb" : "#eaf3de", color: expired ? "#a32d2d" : "#3b6d11" }}>
                      {expired ? "expired" : "active"}
                    </span>
                  </td>
                </tr>
              );
            })}
          />
        </Card>
      </div>
    </div>
  );
}