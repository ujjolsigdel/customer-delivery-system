import { useState, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { PageHeader, Card, Table, Modal, Field, Btn, StatusBadge, Loading, ErrorMsg } from "../components/UI";

const empty = { name: "", contactPerson: "", email: "", phone: "", billingAddress: "", billingTerms: "net30", billingStatus: "current" };

export default function Customers() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [showInactive, setShowInactive] = useState(false);

  const load = () => {
    setLoading(true);
    api.get(`/api/customers${showInactive ? "?inactive=true" : ""}`)
      .then((r) => setCustomers(r.data))
      .catch(() => setError("Failed to load customers"))
      .finally(() => setLoading(false));
  };
  useEffect(load, [showInactive]);

  const openNew  = () => { setEditing(null); setForm(empty); setShowModal(true); };
  const openEdit = (c) => { setEditing(c); setForm({ ...c }); setShowModal(true); };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await api.put(`/api/customers/${editing._id}`, form);
      else await api.post("/api/customers", form);
      setShowModal(false);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Save failed");
    } finally { setSaving(false); }
  };

  const deactivate = async (c) => {
    if (!confirm(`Deactivate ${c.name}? Their login will be disabled.`)) return;
    await api.patch(`/api/customers/${c._id}/deactivate`);
    load();
  };
  const reactivate = async (c) => {
    await api.patch(`/api/customers/${c._id}/reactivate`);
    load();
  };

  const f   = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const inp = { fontSize: 13, padding: "7px 10px", border: "0.5px solid #c8c7c0", borderRadius: 8, outline: "none", fontFamily: "inherit" };
  const sel = { ...inp, background: "#fff" };
  const td  = { padding: "10px 12px", borderBottom: "0.5px solid #e0dfd8", fontSize: 13, verticalAlign: "middle" };

  if (loading) return <Loading />;
  if (error)   return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <PageHeader
        title="Customers"
        action={
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ fontSize: 12, color: "#73726c", display: "flex", alignItems: "center", gap: 4 }}>
              <input type="checkbox" checked={showInactive} onChange={(e) => setShowInactive(e.target.checked)} />
              Show inactive
            </label>
            <Btn variant="primary" onClick={openNew}>+ New customer</Btn>
          </div>
        }
      />
      <div style={{ marginTop: 20 }}>
        <Card style={{ padding: 0 }}>
          <Table
            cols={["ID", "Company", "Contact", "Email", "Phone", "Terms", "Billing", "Status", ""]}
            rows={customers.map((c) => (
              <tr key={c._id}>
                <td style={td}>{c.customerId}</td>
                <td style={{ ...td, fontWeight: 500 }}>{c.name}</td>
                <td style={td}>{c.contactPerson}</td>
                <td style={{ ...td, color: "#185fa5" }}>{c.email}</td>
                <td style={td}>{c.phone}</td>
                <td style={td}>{c.billingTerms}</td>
                <td style={td}>{c.billingStatus}</td>
                <td style={td}><StatusBadge active={c.isActive} /></td>
                <td style={td}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn size="sm" onClick={() => openEdit(c)}>Edit</Btn>
                    {isAdmin && (c.isActive
                      ? <Btn size="sm" variant="danger" onClick={() => deactivate(c)}>Deactivate</Btn>
                      : <Btn size="sm" onClick={() => reactivate(c)}>Reactivate</Btn>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          />
        </Card>
      </div>

      {showModal && (
        <Modal title={editing ? "Edit customer" : "New customer"} onClose={() => setShowModal(false)}>
          <form onSubmit={save} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
            <Field label="Company name *"><input required style={inp} value={form.name} onChange={f("name")} /></Field>
            <Field label="Contact person"><input style={inp} value={form.contactPerson} onChange={f("contactPerson")} /></Field>
            <Field label="Email"><input type="email" style={inp} value={form.email} onChange={f("email")} /></Field>
            <Field label="Phone"><input style={inp} value={form.phone} onChange={f("phone")} /></Field>
            <Field label="Billing address"><input style={inp} value={form.billingAddress} onChange={f("billingAddress")} /></Field>
            <Field label="Billing terms">
              <select style={sel} value={form.billingTerms} onChange={f("billingTerms")}>
                <option value="net15">Net 15</option>
                <option value="net30">Net 30</option>
                <option value="net60">Net 60</option>
              </select>
            </Field>
            <Field label="Billing status">
              <select style={sel} value={form.billingStatus} onChange={f("billingStatus")}>
                <option value="current">Current</option>
                <option value="overdue">Overdue</option>
                <option value="suspended">Suspended</option>
              </select>
            </Field>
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