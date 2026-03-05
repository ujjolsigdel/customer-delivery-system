import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Clock, CheckCircle2, AlertTriangle } from "lucide-react";

const statuses = [
  { label: "On the Way", count: 84, icon: Truck, color: "text-accent" },
  { label: "Pending Pickup", count: 42, icon: Clock, color: "text-warning" },
  { label: "Delivered Today", count: 156, icon: CheckCircle2, color: "text-success" },
  { label: "Delayed", count: 7, icon: AlertTriangle, color: "text-destructive" },
];

export function DeliveryStatus() {
  return (
    <Card className="border-none shadow-sm animate-fade-in" style={{ animationDelay: "480ms" }}>
      <CardHeader>
        <CardTitle className="font-heading text-base">Live Delivery Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {statuses.map((s) => (
          <div key={s.label} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <s.icon className={`h-4 w-4 ${s.color}`} />
              <span className="text-sm">{s.label}</span>
            </div>
            <span className="font-heading font-bold text-lg">{s.count}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
