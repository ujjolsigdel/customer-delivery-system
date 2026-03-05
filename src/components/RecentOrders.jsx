import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useNavigate, Link } from "react-router-dom";
import { allOrders, statusStyles } from "@/data/mockData";

const recentOrders = allOrders.slice(0, 6);

export function RecentOrders() {
  const navigate = useNavigate();

  return (
    <Card className="border-none shadow-sm animate-fade-in" style={{ animationDelay: "320ms" }}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading text-base">Recent Orders</CardTitle>
        <Link to="/orders" className="text-xs text-accent hover:underline font-medium">
          View all →
        </Link>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Order ID</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Customer</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground hidden md:table-cell">Destination</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</TableHead>
              <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentOrders.map((order) => (
              <TableRow key={order.id} className="cursor-pointer" onClick={() => navigate(`/orders/${order.id}`)}>
                <TableCell className="font-medium font-heading text-sm text-accent">{order.id}</TableCell>
                <TableCell className="text-sm">
                  <Link to={`/customers/${order.customerId}`} className="hover:text-accent hover:underline" onClick={(e) => e.stopPropagation()}>
                    {order.customer}
                  </Link>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground hidden md:table-cell">{order.destination}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-[10px] capitalize ${statusStyles[order.status]}`}>
                    {order.status.replace("-", " ")}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-sm font-medium">{order.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
