import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Download, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { allOrders, statusStyles } from "@/data/mockData";

export default function Orders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();

  const filtered = allOrders.filter((o) => {
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Orders</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage and track all customer orders.</p>
          </div>
          <Button className="gap-2"><Plus className="h-4 w-4" /> New Order</Button>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search orders..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px]">
                  <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-transit">In Transit</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon"><Download className="h-4 w-4" /></Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Order ID</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Customer</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground hidden md:table-cell">Destination</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Items</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Date</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((order) => (
                  <TableRow key={order.id} className="cursor-pointer" onClick={() => navigate(`/orders/${order.id}`)}>
                    <TableCell className="font-medium font-heading text-sm text-accent">{order.id}</TableCell>
                    <TableCell className="text-sm">
                      <Link to={`/customers/${order.customerId}`} className="hover:text-accent hover:underline" onClick={(e) => e.stopPropagation()}>
                        {order.customer}
                      </Link>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground hidden md:table-cell">{order.destination}</TableCell>
                    <TableCell className="text-sm hidden sm:table-cell">{order.items}</TableCell>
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
            {filtered.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-8">No orders found.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

