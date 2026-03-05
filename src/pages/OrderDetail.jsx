import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Package, User, Calendar, DollarSign } from "lucide-react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { allOrders, deliveries, statusStyles } from "@/data/mockData";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = allOrders.find((o) => o.id === id);
  const delivery = deliveries.find((d) => d.orderId === id);

  if (!order) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <p className="text-muted-foreground">Order not found.</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate("/orders")}>Back to Orders</Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/orders")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">{order.id}</h1>
            <p className="text-sm text-muted-foreground">Order Details</p>
          </div>
          <Badge variant="outline" className={`ml-auto text-xs capitalize ${statusStyles[order.status]}`}>
            {order.status.replace("-", " ")}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-none shadow-sm">
            <CardHeader><CardTitle className="font-heading text-base">Customer</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-heading font-semibold text-primary">
                  {order.customer.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <Link to={`/customers/${order.customerId}`} className="font-medium text-sm text-accent hover:underline">{order.customer}</Link>
                  <p className="text-xs text-muted-foreground">{order.customerId}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader><CardTitle className="font-heading text-base">Shipping</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{order.destination}</span>
              </div>
              {delivery && (
                <Link to={`/deliveries`} className="text-xs text-accent hover:underline">
                  View Delivery {delivery.id} →
                </Link>
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader><CardTitle className="font-heading text-base">Order Info</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground"><Package className="h-4 w-4" /> Items</span>
                <span className="font-medium">{order.items}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground"><Calendar className="h-4 w-4" /> Date</span>
                <span className="font-medium">{order.date}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground"><DollarSign className="h-4 w-4" /> Amount</span>
                <span className="font-heading font-bold">{order.amount}</span>
              </div>
            </CardContent>
          </Card>

          {delivery && (
            <Card className="border-none shadow-sm">
              <CardHeader><CardTitle className="font-heading text-base">Delivery Status</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm"><span className="text-muted-foreground">Driver:</span> {delivery.driver}</p>
                <p className="text-sm"><span className="text-muted-foreground">Vehicle:</span> {delivery.vehicle}</p>
                <p className="text-sm"><span className="text-muted-foreground">ETA:</span> {delivery.eta}</p>
                <p className="text-sm"><span className="text-muted-foreground">Progress:</span> {delivery.progress}%</p>
                {(order.status === "in-transit") && (
                  <Link to="/tracking" className="text-xs text-accent hover:underline">Track Live →</Link>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
    
