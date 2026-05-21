import { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import { PageHeader, Card, MetricCard, Loading, ErrorMsg, Btn } from "../components/UI";
import Chart from "chart.js/auto";

export default function Reports() {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState("");
  const [from, setFrom]     = useState("");
  const [to, setTo]         = useState("");
  const barRef      = useRef(null);
  const barChart    = useRef(null);

  const load = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to)   params.set("to", to);
    api.get(`/api/reports/summary?${params}`)
      .then((r) => setData(r.data))
      .catch(() => setError("Failed to load report"))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  useEffect(() => {
    if (!data || !barRef.current) return;
    if (barChart.current) barChart.current.destroy();
    const months = Object.keys(data.byMonth).sort();
    barChart.current = new Chart(barRef.current, {
      type: "bar",
      data: {
        labels: months,
        datasets: [{ label: "Revenue", data: months.map((m) => data.byMonth[m]), backgroundColor: "#3266ad", borderRadius: 4 }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { ticks: { callback: (v) => "€" + v.toLocaleString() } } },
      },
    });
    return () => barChart.current?.destroy();
  }, [data]);

  const exportCSV = () => {
    if (!data) return;
    const months = Object.keys(data.byMonth).sort();
    const rows   = [["Month", "Revenue"], ...months.map((m) => [m, data.byMonth[m]])];
    const blob   = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "revenue-report.csv"; a.click();
  };

  const inp = { fontSize: 13, padding: "6px 10px", border: "0.5px solid #c8c7c0", borderRadius: 8, outline: "none", fontFamily: "inherit" };

  return (
    <div style={{ padding: 28 }}>
      <PageHeader title="Reports" action={<Btn onClick={exportCSV}>Export CSV</Btn>} />
      <div style={{ display: "flex", gap: 10, alignItems: "center", margin: "20px 0" }}>
        <span style={{ fontSize: 13, color: "#73726c" }}>From</span>
        <input type="date" style={inp} value={from} onChange={(e) => setFrom(e.target.value)} />
        <span style={{ fontSize: 13, color: "#73726c" }}>to</span>
        <input type="date" style={inp} value={to} onChange={(e) => setTo(e.target.value)} />
        <Btn variant="primary" onClick={load}>Apply</Btn>
        <Btn onClick={() => { setFrom(""); setTo(""); setTimeout(load, 0); }}>Clear</Btn>
      </div>
      {loading && <Loading />}
      {error   && <ErrorMsg msg={error} />}
      {data && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
            <MetricCard label="Total orders"     value={data.totalOrders} />
            <MetricCard label="Total revenue"    value={"€" + (data.totalRevenue || 0).toLocaleString()} />
            <MetricCard label="Active customers" value={data.activeCustomers} />
            <MetricCard label="Active guarantees" value={data.activeGuarantees} />
          </div>
          <Card>
            <div style={{ fontWeight: 500, fontSize: 13, color: "#73726c", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.04em" }}>Revenue by month</div>
            <div style={{ position: "relative", height: 260 }}><canvas ref={barRef} /></div>
          </Card>
        </>
      )}
    </div>
  );
}