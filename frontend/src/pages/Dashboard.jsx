import { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import { MetricCard, Card, Loading, ErrorMsg } from "../components/UI";
import Chart from "chart.js/auto";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    api.get("/api/reports/summary")
      .then((r) => setData(r.data))
      .catch(() => setError("Failed to load dashboard data"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!data || !chartRef.current) return;
    if (chartInstance.current) chartInstance.current.destroy();
    const months = Object.keys(data.byMonth).sort();
    chartInstance.current = new Chart(chartRef.current, {
      type: "bar",
      data: {
        labels: months,
        datasets: [{ label: "Revenue", data: months.map((m) => data.byMonth[m]), backgroundColor: "#3266ad", borderRadius: 4 }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { ticks: { callback: (v) => "€" + v.toLocaleString() } } },
      },
    });
    return () => chartInstance.current?.destroy();
  }, [data]);

  if (loading) return <Loading />;
  if (error) return <ErrorMsg msg={error} />;

  return (
    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 20, fontWeight: 500, marginBottom: 24 }}>Dashboard</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
        <MetricCard label="Total orders"     value={data.totalOrders} />
        <MetricCard label="Total revenue"    value={"€" + (data.totalRevenue || 0).toLocaleString()} />
        <MetricCard label="Active customers" value={data.activeCustomers} />
        <MetricCard label="Active guarantees" value={data.activeGuarantees} />
      </div>
      <Card>
        <div style={{ fontWeight: 500, fontSize: 13, color: "#73726c", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          Revenue by month
        </div>
        <div style={{ position: "relative", height: 240 }}>
          <canvas ref={chartRef} />
        </div>
      </Card>
    </div>
  );
}