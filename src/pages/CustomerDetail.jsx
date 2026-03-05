import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Mail, Phone, Calendar, Package, DollarSign } from "lucide-react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { customers, allOrders, statusStyles, customerStatusStyles } from "@/data/mockData";

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const customer = customers.find((c) => c.id === id);
  const customerOrders = allOrders.filter((o) => o.customerId === id);

  if (!customer) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <p className="text-muted-foreground">Customer not found.</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate("/customers")}>Back to Customers</Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/customers")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-heading font-bold text-primary">
              {customer.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">{customer.name}</h1>
              <p className="text-sm text-muted-foreground">{customer.id}</p>
            </div>
          </div>
          <Badge variant="outline" className={`ml-auto text-xs capitalize ${customerStatusStyles[customer.status]}`}>
            {customer.status}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-none shadow-sm">
            <CardContent className="p-4 space-y-2">
              <p className="text-xs text-muted-foreground">Contact</p>
              <p className="text-sm flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-muted-foreground" /> {customer.email}</p>
              <p className="text-sm flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-muted-foreground" /> {customer.phone}</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-4 space-y-2">
              <p className="text-xs text-muted-foreground">Orders & Spending</p>
              <p className="text-sm flex items-center gap-2"><Package className="h-3.5 w-3.5 text-muted-foreground" /> {customer.orders} orders</p>
              <p className="text-sm flex items-center gap-2"><DollarSign className="h-3.5 w-3.5 text-muted-foreground" /> {customer.spent} total</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-4 space-y-2">
              <p className="text-xs text-muted-foreground">Member Since</p>
              <p className="text-sm flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-muted-foreground" /> {customer.joined}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading text-base">Order History</CardTitle>
          </CardHeader>
          <CardContent>
            {customerOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No orders found.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Order ID</TableHead>
                    <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Destination</TableHead>
                    <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</TableHead>
                    <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Date</TableHead>
                    <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerOrders.map((order) => (
                    <TableRow key={order.id} className="cursor-pointer" onClick={() => navigate(`/orders/${order.id}`)}>
                      <TableCell className="font-medium font-heading text-sm text-accent">{order.id}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{order.destination}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-[10px] capitalize ${statusStyles[order.status]}`}>
                          {order.status.replace("-", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{order.date}</TableCell>
                      <TableCell className="text-right text-sm font-medium">{order.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

