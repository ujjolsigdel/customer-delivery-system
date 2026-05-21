import { useState, useEffect } from "react";
import api from "../api/axios";
import { Card, Loading, ErrorMsg } from "../components/UI";

export default function MySupport() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    api.get("/api/orders")
      .then((r) => setOrders(r.data.filter((o) => o.guarantee?.startDate)))
      .catch(() => setError("Failed to load support info"))
      .finally(() => setLoading(false));
  }, []);

  const isExpired = (date) => date && new Date(date) < new Date();

  if (loading) return <Loading />;
  if (error)   return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 20 }}>Support & Guarantee</h2>
      {orders.length === 0
        ? <Card><p style={{ color: "#73726c", fontSize: 13 }}>No active guarantees found.</p></Card>
        : orders.map((o) => {
            const g = o.guarantee;
            const gExp = isExpired(g.endDate);
            const sExp = isExpired(g.supportSubscriptionEnd);
            return (
              <Card key={o._id} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 15 }}>
                      {o.items?.map((i) => i.productSnapshot?.name || i.product?.name).join(", ") || o.orderId}
                    </div>
                    <div style={{ fontSize: 12, color: "#73726c", marginTop: 2 }}>Order {o.orderId}</div>
                  </div>
                  <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 10, fontWeight: 500, background: "#e6f1fb", color: "#185fa5" }}>
                    {g.supportLevel} support
                  </span>
                </div>
                {[
                  ["Guarantee period", g.startDate && g.endDate ? `${new Date(g.startDate).toLocaleDateString()} – ${new Date(g.endDate).toLocaleDateString()}` : "—"],
                  ["Guarantee status", <Badge expired={gExp} />],
                  ["Length", `${g.lengthMonths} months`],
                  ["Support package", g.supportPackageType],
                  ["Subscription end", g.supportSubscriptionEnd ? new Date(g.supportSubscriptionEnd).toLocaleDateString() : "—"],
                  ["Subscription status", <Badge expired={sExp} />],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "0.5px solid #e0dfd8", fontSize: 13 }}>
                    <span style={{ color: "#73726c" }}>{label}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </Card>
            );
          })}
    </div>
  );
}

function Badge({ expired }) {
  return (
    <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, fontWeight: 500, background: expired ? "#fcebeb" : "#eaf3de", color: expired ? "#a32d2d" : "#3b6d11" }}>
      {expired ? "expired" : "active"}
    </span>
  );
}