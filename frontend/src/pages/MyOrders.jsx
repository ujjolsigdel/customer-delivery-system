import { useState, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Card, Table, DeliveryBadge, BillingBadge, Loading, ErrorMsg } from "../components/UI";

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    api.get("/api/orders")
      .then((r) => setOrders(r.data))
      .catch(() => setError("Failed to load your orders"))
      .finally(() => setLoading(false));
  }, []);

  const td = { padding: "10px 12px", borderBottom: "0.5px solid #e0dfd8", fontSize: 13, verticalAlign: "middle" };

  if (loading) return <Loading />;
  if (error)   return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, background: "#fff", border: "0.5px solid #e0dfd8", borderRadius: 12, padding: "20px 24px", marginBottom: 24 }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#e6f1fb", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 15, color: "#185fa5", flexShrink: 0 }}>
          {user?.name?.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div style={{ fontWeight: 500, fontSize: 15 }}>{user?.name}</div>
          <div style={{ fontSize: 12, color: "#73726c", marginTop: 2 }}>{user?.email}</div>
        </div>
      </div>
      <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>My orders</h2>
      <Card style={{ padding: 0 }}>
        <Table
          cols={["Order ID", "Products", "Total", "Order date", "Delivery", "Billing"]}
          emptyMsg="No orders found"
          rows={orders.map((o) => (
            <tr key={o._id}>
              <td style={{ ...td, fontWeight: 500 }}>{o.orderId}</td>
              <td style={{ ...td, color: "#73726c" }}>{o.items?.map((i) => i.productSnapshot?.name || i.product?.name).join(", ") || "—"}</td>
              <td style={td}>€{(o.totalPrice || 0).toLocaleString()}</td>
              <td style={td}>{new Date(o.orderDate).toLocaleDateString()}</td>
              <td style={td}><DeliveryBadge status={o.deliveryStatus} /></td>
              <td style={td}><BillingBadge  status={o.billingStatus} /></td>
            </tr>
          ))}
        />
      </Card>
    </div>
  );
}