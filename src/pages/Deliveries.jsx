import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Truck, Clock, CheckCircle, MapPin, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { deliveries, deliveryStatusStyles } from "@/data/mockData";

const statusIcon = {
  "in-transit": <Truck className="h-4 w-4 text-accent" />,
  completed: <CheckCircle className="h-4 w-4 text-success" />,
  scheduled: <Clock className="h-4 w-4 text-warning" />,
};

const stats = [
  { label: "Active Deliveries", value: "12", icon: Truck, color: "text-accent" },
  { label: "Completed Today", value: "28", icon: CheckCircle, color: "text-success" },
  { label: "Scheduled", value: "8", icon: Clock, color: "text-warning" },
  { label: "Total Packages", value: "156", icon: Package, color: "text-primary" },
];

export default function Deliveries() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Deliveries</h1>
          <p className="text-sm text-muted-foreground mt-1">Track and manage active deliveries.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="border-none shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-muted ${s.color}`}><s.icon className="h-5 w-5" /></div>
                <div>
                  <p className="text-2xl font-heading font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4">
          {deliveries.map((d) => (
            <Card key={d.id} className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">{statusIcon[d.status]}</div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-heading font-semibold text-sm">{d.id}</span>
                        <Badge variant="outline" className={`text-[10px] capitalize ${deliveryStatusStyles[d.status]}`}>
                          {d.status.replace("-", " ")}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{d.driver} · {d.vehicle}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {d.origin} → {d.destination}
                      </div>
                      <Link to={`/orders/${d.orderId}`} className="text-xs text-accent hover:underline">
                        View Order {d.orderId} →
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 sm:text-right">
                    <div>
                      <p className="text-xs text-muted-foreground">Packages</p>
                      <p className="font-heading font-semibold text-sm">{d.packages}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">ETA</p>
                      <p className="font-heading font-semibold text-sm">{d.eta}</p>
                    </div>
                    <div className="w-24">
                      <p className="text-xs text-muted-foreground mb-1">{d.progress}%</p>
                      <Progress value={d.progress} className="h-1.5" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
