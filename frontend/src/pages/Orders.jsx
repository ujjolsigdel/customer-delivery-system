import { useState, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { PageHeader, Card, Table, Modal, Field, Btn, DeliveryBadge, BillingBadge, Loading, ErrorMsg } from "../components/UI";

const emptyItem = { product: "", quantity: 1, finalPrice: "" };
const emptyForm = {
  customer: "", items: [{ ...emptyItem }],
  deliveryStatus: "processing", billingStatus: "pending", notes: "",
  guarantee: { lengthMonths: 12, supportPackageType: "None", supportLevel: "Standard", startDate: "", endDate: "", supportSubscriptionStart: "", supportSubscriptionEnd: "" },
};

export default function Orders() {
  const { user } = useAuth();
  const canEdit = user?.role === "admin" || user?.role === "sales";
  const [orders, setOrders]     = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [form, setForm]         = useState(emptyForm);
  const [saving, setSaving]     = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [o, c, p] = await Promise.all([
        api.get("/api/orders"),
        canEdit ? api.get("/api/customers") : Promise.resolve({ data: [] }),
        api.get("/api/products"),
      ]);
      setOrders(o.data); setCustomers(c.data); setProducts(p.data);
    } catch { setError("Failed to load orders"); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const openNew  = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (o) => {
    setEditing(o);
    setForm({
      customer: o.customer?._id || "",
      items: o.items.map((i) => ({ product: i.product?._id || "", quantity: i.quantity, finalPrice: i.finalPrice })),
      deliveryStatus: o.deliveryStatus,
      billingStatus:  o.billingStatus,
      notes: o.notes || "",
      guarantee: { ...emptyForm.guarantee, ...o.guarantee },
    });
    setShowModal(true);
  };

  const save = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editing) await api.put(`/api/orders/${editing._id}`, form);
      else await api.post("/api/orders", form);
      setShowModal(false); load();
    } catch (err) { alert(err.response?.data?.message || "Save failed"); }
    finally { setSaving(false); }
  };

  const setItem = (i, k, v) => setForm((p) => {
    const items = [...p.items];
    items[i] = { ...items[i], [k]: v };
    if (k === "product") {
      const prod = products.find((p) => p._id === v);
      if (prod) items[i].finalPrice = prod.basePrice;
    }
    return { ...p, items };
  });
  const addItem    = () => setForm((p) => ({ ...p, items: [...p.items, { ...emptyItem }] }));
  const removeItem = (i) => setForm((p) => ({ ...p, items: p.items.filter((_, idx) => idx !== i) }));
  const setG = (k, v) => setForm((p) => ({ ...p, guarantee: { ...p.guarantee, [k]: v } }));

  const inp = { fontSize: 13, padding: "7px 10px", border: "0.5px solid #c8c7c0", borderRadius: 8, outline: "none", fontFamily: "inherit", width: "100%" };
  const td  = { padding: "10px 12px", borderBottom: "0.5px solid #e0dfd8", fontSize: 13, verticalAlign: "middle" };

  if (loading) return <Loading />;
  if (error)   return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <PageHeader title="Orders" action={canEdit && <Btn variant="primary" onClick={openNew}>+ New order</Btn>} />
      <div style={{ marginTop: 20 }}>
        <Card style={{ padding: 0 }}>
          <Table
            cols={["Order ID", "Customer", "Items", "Total", "Date", "Delivery", "Billing", "Sales", ...(canEdit ? [""] : [])]}
            rows={orders.map((o) => (
              <tr key={o._id}>
                <td style={{ ...td, fontWeight: 500 }}>{o.orderId}</td>
                <td style={td}>{o.customer?.name || "—"}</td>
                <td style={{ ...td, color: "#73726c" }}>{o.items?.length} item{o.items?.length !== 1 ? "s" : ""}</td>
                <td style={td}>€{(o.totalPrice || 0).toLocaleString()}</td>
                <td style={td}>{new Date(o.orderDate).toLocaleDateString()}</td>
                <td style={td}><DeliveryBadge status={o.deliveryStatus} /></td>
                <td style={td}><BillingBadge  status={o.billingStatus} /></td>
                <td style={td}>{o.assignedSales?.name || "—"}</td>
                {canEdit && <td style={td}><Btn size="sm" onClick={() => openEdit(o)}>Edit</Btn></td>}
              </tr>
            ))}
          />
        </Card>
      </div>

      {showModal && (
        <Modal title={editing ? `Edit ${editing.orderId}` : "New order"} onClose={() => setShowModal(false)}>
          <form onSubmit={save} style={{ marginTop: 16 }}>
            <div style={{ marginBottom: 12 }}>
              <Field label="Customer *">
                <select required style={{ ...inp, background: "#fff" }} value={form.customer} onChange={(e) => setForm((p) => ({ ...p, customer: e.target.value }))}>
                  <option value="">Select customer…</option>
                  {customers.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </Field>
            </div>

            <div style={{ fontSize: 12, color: "#73726c", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Order items</div>
            {form.items.map((item, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 70px 110px 28px", gap: 8, marginBottom: 8, alignItems: "end" }}>
                <Field label={i === 0 ? "Product" : ""}>
                  <select required style={{ ...inp, background: "#fff" }} value={item.product} onChange={(e) => setItem(i, "product", e.target.value)}>
                    <option value="">Select…</option>
                    {products.map((p) => <option key={p._id} value={p._id}>{p.name} — €{p.basePrice}</option>)}
                  </select>
                </Field>
                <Field label={i === 0 ? "Qty" : ""}>
                  <input required type="number" min="1" style={inp} value={item.quantity} onChange={(e) => setItem(i, "quantity", e.target.value)} />
                </Field>
                <Field label={i === 0 ? "Final price (€)" : ""}>
                  <input required type="number" min="0" step="0.01" style={inp} value={item.finalPrice} onChange={(e) => setItem(i, "finalPrice", e.target.value)} />
                </Field>
                <button type="button" onClick={() => removeItem(i)} style={{ alignSelf: "center", marginTop: i === 0 ? 16 : 0, background: "none", border: "none", cursor: "pointer", color: "#a32d2d", fontSize: 16 }}>✕</button>
              </div>
            ))}
            <Btn size="sm" onClick={addItem} style={{ marginBottom: 16 }}>+ Add item</Btn>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Delivery status">
                <select style={{ ...inp, background: "#fff" }} value={form.deliveryStatus} onChange={(e) => setForm((p) => ({ ...p, deliveryStatus: e.target.value }))}>
                  {["processing", "in transit", "delivered", "cancelled"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Billing status">
                <select style={{ ...inp, background: "#fff" }} value={form.billingStatus} onChange={(e) => setForm((p) => ({ ...p, billingStatus: e.target.value }))}>
                  {["pending", "invoiced", "paid", "overdue"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>

            <div style={{ fontSize: 12, color: "#73726c", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Guarantee & support</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Guarantee start"><input type="date" style={inp} value={form.guarantee.startDate?.slice(0,10) || ""} onChange={(e) => setG("startDate", e.target.value)} /></Field>
              <Field label="Guarantee end"><input type="date" style={inp} value={form.guarantee.endDate?.slice(0,10) || ""} onChange={(e) => setG("endDate", e.target.value)} /></Field>
              <Field label="Length (months)"><input type="number" min="1" style={inp} value={form.guarantee.lengthMonths} onChange={(e) => setG("lengthMonths", e.target.value)} /></Field>
              <Field label="Support package">
                <select style={{ ...inp, background: "#fff" }} value={form.guarantee.supportPackageType} onChange={(e) => setG("supportPackageType", e.target.value)}>
                  {["None","Basic","Pro","Enterprise"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Support level">
                <select style={{ ...inp, background: "#fff" }} value={form.guarantee.supportLevel} onChange={(e) => setG("supportLevel", e.target.value)}>
                  {["Standard","Priority","Dedicated"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Support sub. end"><input type="date" style={inp} value={form.guarantee.supportSubscriptionEnd?.slice(0,10) || ""} onChange={(e) => setG("supportSubscriptionEnd", e.target.value)} /></Field>
            </div>

            <Field label="Notes">
              <textarea rows={2} style={{ ...inp, resize: "vertical" }} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} />
            </Field>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
              <Btn onClick={() => setShowModal(false)}>Cancel</Btn>
              <Btn variant="primary" type="submit" disabled={saving}>{saving ? "Saving…" : "Save order"}</Btn>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}