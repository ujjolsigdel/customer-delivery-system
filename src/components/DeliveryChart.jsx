import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { day: "Mon", orders: 42, delivered: 38 },
  { day: "Tue", orders: 55, delivered: 49 },
  { day: "Wed", orders: 38, delivered: 35 },
  { day: "Thu", orders: 67, delivered: 58 },
  { day: "Fri", orders: 73, delivered: 64 },
  { day: "Sat", orders: 48, delivered: 44 },
  { day: "Sun", orders: 31, delivered: 29 },
];

export function DeliveryChart() {
  return (
    <Card className="border-none shadow-sm animate-fade-in" style={{ animationDelay: "400ms" }}>
      <CardHeader>
        <CardTitle className="font-heading text-base">Weekly Overview</CardTitle>
        <p className="text-xs text-muted-foreground">Orders vs Deliveries this week</p>
      </CardHeader>

      <CardContent>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 89%)" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(20 12% 46%)" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(20 12% 46%)" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(30 20% 100%)",
                  border: "1px solid hsl(30 15% 89%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
              />
              <Bar dataKey="orders" fill="hsl(15 70% 28%)" radius={[4, 4, 0, 0]} name="Orders" />
              <Bar dataKey="delivered" fill="hsl(24 92% 53%)" radius={[4, 4, 0, 0]} name="Delivered" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}