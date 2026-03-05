import { Package, Truck, Users, DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const metrics = [
  {
    title: "Total Orders",
    value: "2,847",
    change: "+12.5%",
    trend: "up",
    icon: Package,
    iconBg: "bg-primary/10 text-primary",
  },
  {
    title: "Active Deliveries",
    value: "184",
    change: "+3.2%",
    trend: "up",
    icon: Truck,
    iconBg: "bg-accent/10 text-accent",
  },
  {
    title: "Customers",
    value: "1,429",
    change: "+8.1%",
    trend: "up",
    icon: Users,
    iconBg: "bg-primary/10 text-primary",
  },
  {
    title: "Revenue",
    value: "$48,290",
    change: "-2.4%",
    trend: "down",
    icon: DollarSign,
    iconBg: "bg-warning/10 text-warning",
  },
];

export function MetricsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, i) => (
        <Card
          key={metric.title}
          className="animate-fade-in border-none shadow-sm"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {metric.title}
            </CardTitle>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${metric.iconBg}`}>
              <metric.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-heading font-bold text-foreground">{metric.value}</div>
            <div className="mt-1 flex items-center gap-1 text-xs">
              {metric.trend === "up" ? (
                <TrendingUp className="h-3 w-3 text-success" />
              ) : (
                <TrendingDown className="h-3 w-3 text-destructive" />
              )}
              <span className={metric.trend === "up" ? "text-success" : "text-destructive"}>
                {metric.change}
              </span>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
