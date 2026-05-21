import { useState, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { PageHeader, Card, Table, Modal, Field, Btn, StatusBadge, Loading, ErrorMsg } from "../components/UI";

const empty = { name: "", description: "", basePrice: "", type: "Product", isActive: true };

export default function Products() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm]       = useState(empty);
  const [saving, setSaving]   = useState(false);
  const [showAll, setShowAll] = useState(false);

  const load = () => {
    setLoading(true);
    api.get(`/api/products${showAll ? "?all=true" : ""}`)
      .then((r) => setProducts(r.data))
      .catch(() => setError("Failed to load products"))
      .finally(() => setLoading(false));
  };
  useEffect(load, [showAll]);

  const openNew  = () => { setEditing(null); setForm(empty); setShowModal(true); };
  const openEdit = (p) => { setEditing(p); setForm({ ...p }); setShowModal(true); };

  const save = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editing) await api.put(`/api/products/${editing._id}`, form);
      else await api.post("/api/products", form);
      setShowModal(false); load();
    } catch (err) { alert(err.response?.data?.message || "Save failed"); }
    finally { setSaving(false); }
  };

  const deactivate = async (p) => {
    if (!confirm(`Deactivate "${p.name}"?`)) return;
    await api.patch(`/api/products/${p._id}/deactivate`);
    load();
  };

  const f   = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));
  const inp = { fontSize: 13, padding: "7px 10px", border: "0.5px solid #c8c7c0", borderRadius: 8, outline: "none", fontFamily: "inherit" };
  const td  = { padding: "10px 12px", borderBottom: "0.5px solid #e0dfd8", fontSize: 13, verticalAlign: "middle" };

  if (loading) return <Loading />;
  if (error)   return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <PageHeader
        title="Products & Services"
        action={
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ fontSize: 12, color: "#73726c", display: "flex", alignItems: "center", gap: 4 }}>
              <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} />
              Show inactive
            </label>
            {isAdmin && <Btn variant="primary" onClick={openNew}>+ Add product</Btn>}
          </div>
        }
      />
      <div style={{ marginTop: 20 }}>
        <Card style={{ padding: 0 }}>
          <Table
            cols={["ID", "Name", "Description", "Base price", "Type", "Status", ...(isAdmin ? [""] : [])]}
            rows={products.map((p) => (
              <tr key={p._id}>
                <td style={td}>{p.productId}</td>
                <td style={{ ...td, fontWeight: 500 }}>{p.name}</td>
                <td style={{ ...td, color: "#73726c" }}>{p.description}</td>
                <td style={td}>€{(p.basePrice || 0).toLocaleString()}</td>
                <td style={td}>
                  <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: "#e6f1fb", color: "#185fa5", fontWeight: 500 }}>
                    {p.type}
                  </span>
                </td>
                <td style={td}><StatusBadge active={p.isActive} /></td>
                {isAdmin && (
                  <td style={td}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn size="sm" onClick={() => openEdit(p)}>Edit</Btn>
                      {p.isActive && <Btn size="sm" variant="danger" onClick={() => deactivate(p)}>Deactivate</Btn>}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          />
        </Card>
      </div>

      {showModal && (
        <Modal title={editing ? "Edit product" : "New product"} onClose={() => setShowModal(false)}>
          <form onSubmit={save} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
            <Field label="Name *"><input required style={inp} value={form.name} onChange={f("name")} /></Field>
            <Field label="Type">
              <select style={{ ...inp, background: "#fff" }} value={form.type} onChange={f("type")}>
                <option>Product</option><option>Service</option>
              </select>
            </Field>
            <Field label="Base price (€) *">
              <input required type="number" min="0" step="0.01" style={inp} value={form.basePrice} onChange={f("basePrice")} />
            </Field>
            <Field label="Status">
              <select style={{ ...inp, background: "#fff" }} value={form.isActive ? "active" : "inactive"} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.value === "active" }))}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </Field>
            <div style={{ gridColumn: "1/-1" }}>
              <Field label="Description"><input style={inp} value={form.description} onChange={f("description")} /></Field>
            </div>
            <div style={{ gridColumn: "1/-1", display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 8 }}>
              <Btn onClick={() => setShowModal(false)}>Cancel</Btn>
              <Btn variant="primary" type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Btn>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}