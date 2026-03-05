import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Mail, Phone, UserPlus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { customers, customerStatusStyles } from "@/data/mockData";

export default function Customers() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Customers</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your customer database.</p>
          </div>
          <Button className="gap-2"><UserPlus className="h-4 w-4" /> Add Customer</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-none shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Total Customers</p>
              <p className="text-2xl font-heading font-bold mt-1">{customers.length}</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">VIP Customers</p>
              <p className="text-2xl font-heading font-bold mt-1 text-accent">{customers.filter(c => c.status === "vip").length}</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Avg. Orders</p>
              <p className="text-2xl font-heading font-bold mt-1">{Math.round(customers.reduce((a, c) => a + c.orders, 0) / customers.length)}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-4">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search customers..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Customer</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground hidden md:table-cell">Contact</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Orders</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Total Spent</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id} className="cursor-pointer" onClick={() => navigate(`/customers/${c.id}`)}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-heading font-semibold text-primary">
                          {c.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{c.name}</p>
                          <p className="text-xs text-muted-foreground md:hidden">{c.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="space-y-0.5">
                        <p className="text-sm flex items-center gap-1"><Mail className="h-3 w-3 text-muted-foreground" /> {c.email}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1"><Phone className="h-3 w-3" /> {c.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-heading font-semibold text-sm">{c.orders}</TableCell>
                    <TableCell className="text-sm font-medium hidden sm:table-cell">{c.spent}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] capitalize ${customerStatusStyles[c.status]}`}>{c.status}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground hidden lg:table-cell">{c.joined}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
 