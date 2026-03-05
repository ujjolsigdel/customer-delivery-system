import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer, Area, AreaChart,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Package, Truck, Users, FileText, Download } from "lucide-react";
import {
  salesByDay,
  salesByCategory,
  salesReportSummary,
  topProducts,
} from "@/data/mockData";

const revenueData = [
  { month: "Sep", revenue: 18200, orders: 340 },
  { month: "Oct", revenue: 22400, orders: 410 },
  { month: "Nov", revenue: 19800, orders: 380 },
  { month: "Dec", revenue: 28900, orders: 520 },
  { month: "Jan", revenue: 25100, orders: 460 },
  { month: "Feb", revenue: 31200, orders: 580 },
];

const deliveryPerformance = [
  { day: "Mon", onTime: 92, late: 8 },
  { day: "Tue", onTime: 88, late: 12 },
  { day: "Wed", onTime: 95, late: 5 },
  { day: "Thu", onTime: 90, late: 10 },
  { day: "Fri", onTime: 87, late: 13 },
  { day: "Sat", onTime: 94, late: 6 },
  { day: "Sun", onTime: 96, late: 4 },
];

const regionData = [
  { name: "Northeast", value: 35, color: "hsl(15, 70%, 28%)" },
  { name: "West Coast", value: 28, color: "hsl(24, 92%, 53%)" },
  { name: "Midwest", value: 20, color: "hsl(45, 93%, 47%)" },
  { name: "Southeast", value: 17, color: "hsl(30, 20%, 70%)" },
];

const categoryColors = [
  "hsl(15, 70%, 28%)",
  "hsl(24, 92%, 53%)",
  "hsl(45, 93%, 47%)",
  "hsl(142, 55%, 40%)",
  "hsl(280, 60%, 50%)",
  "hsl(30, 20%, 60%)",
];

const kpis = [
  { label: "Total Revenue", value: "$31.2K", change: "+12.4%", up: true, icon: DollarSign },
  { label: "Total Orders", value: "580", change: "+8.2%", up: true, icon: Package },
  { label: "Delivery Rate", value: "94.2%", change: "+2.1%", up: true, icon: Truck },
  { label: "New Customers", value: "48", change: "-3.5%", up: false, icon: Users },
];

const chartConfig = {
  revenue: { label: "Revenue", color: "hsl(24, 92%, 53%)" },
  orders: { label: "Orders", color: "hsl(15, 70%, 28%)" },
  sales: { label: "Sales", color: "hsl(24, 92%, 53%)" },
  onTime: { label: "On Time", color: "hsl(142, 55%, 40%)" },
  late: { label: "Late", color: "hsl(0, 72%, 51%)" },
};

function formatCurrency(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
}

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Performance metrics and delivery insights.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k) => (
            <Card key={k.label} className="border-none shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <k.icon className="h-4 w-4 text-muted-foreground" />
                  <span className={`text-xs font-medium flex items-center gap-0.5 ${k.up ? "text-success" : "text-destructive"}`}>
                    {k.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {k.change}
                  </span>
                </div>
                <p className="text-2xl font-heading font-bold">{k.value}</p>
                <p className="text-xs text-muted-foreground">{k.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="sales" className="space-y-4">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="sales" className="gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              Sales Reports
            </TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="regions">Regions</TabsTrigger>
          </TabsList>

          <TabsContent value="sales" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="font-heading text-lg font-semibold text-foreground">Sales Report</h2>
                <p className="text-sm text-muted-foreground">Weekly and period-over-period sales metrics.</p>
              </div>
              <Button variant="outline" size="sm" className="gap-2 w-fit">
                <Download className="h-4 w-4" />
                Export report
              </Button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-muted-foreground">This week</p>
                  <p className="text-xl font-heading font-bold mt-1">{formatCurrency(salesReportSummary.thisWeek.revenue)}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{salesReportSummary.thisWeek.orders} orders</p>
                  <p className="text-xs text-success mt-1 flex items-center gap-0.5">
                    <TrendingUp className="h-3 w-3" />
                    {(((salesReportSummary.thisWeek.revenue - salesReportSummary.lastWeek.revenue) / salesReportSummary.lastWeek.revenue) * 100).toFixed(1)}% vs last week
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-muted-foreground">Avg. order value</p>
                  <p className="text-xl font-heading font-bold mt-1">{formatCurrency(salesReportSummary.thisWeek.avgOrder)}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">This week</p>
                </CardContent>
              </Card>
              <Card className="border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-muted-foreground">Month to date</p>
                  <p className="text-xl font-heading font-bold mt-1">{formatCurrency(salesReportSummary.monthToDate.revenue)}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{salesReportSummary.monthToDate.orders} orders</p>
                </CardContent>
              </Card>
              <Card className="border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <p className="text-xs font-medium text-muted-foreground">Quarter to date</p>
                  <p className="text-xl font-heading font-bold mt-1">{formatCurrency(salesReportSummary.quarterToDate.revenue)}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{salesReportSummary.quarterToDate.orders} orders</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="font-heading text-base">Sales by day (this week)</CardTitle>
                  <CardDescription>Daily revenue and order count</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={{ ...chartConfig, sales: chartConfig.sales, orders: chartConfig.orders }} className="h-[260px] w-full">
                    <BarChart data={salesByDay} barGap={6}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border/50" />
                      <XAxis dataKey="day" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v >= 1000 ? v / 1000 + "k" : v}`} />
                      <ChartTooltip content={<ChartTooltipContent formatter={(v) => (typeof v === "number" && v >= 100 ? "$" + v.toLocaleString() : v)} />} />
                      <Bar dataKey="sales" fill="var(--color-sales)" radius={[4, 4, 0, 0]} name="Revenue" />
                      <Bar dataKey="orders" fill="var(--color-orders)" radius={[4, 4, 0, 0]} name="Orders" />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="font-heading text-base">Revenue by category</CardTitle>
                  <CardDescription>Share of total sales</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="h-[200px] w-[200px] shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={salesByCategory}
                            cx="50%"
                            cy="50%"
                            innerRadius={48}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="share"
                          >
                            {salesByCategory.map((_, i) => (
                              <Cell key={i} fill={categoryColors[i % categoryColors.length]} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-2 min-w-0 flex-1">
                      {salesByCategory.map((c, i) => (
                        <div key={c.category} className="flex items-center justify-between gap-2 text-sm">
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className="h-2.5 w-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: categoryColors[i % categoryColors.length] }}
                            />
                            <span className="truncate text-foreground">{c.category}</span>
                          </div>
                          <span className="font-heading font-medium shrink-0">{c.share}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="font-heading text-base">Top selling products</CardTitle>
                <CardDescription>By units sold and revenue this period</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-border/50">
                      <TableHead className="text-muted-foreground font-medium">Product</TableHead>
                      <TableHead className="text-muted-foreground font-medium">Category</TableHead>
                      <TableHead className="text-muted-foreground font-medium text-right">Units</TableHead>
                      <TableHead className="text-muted-foreground font-medium text-right">Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topProducts.map((p) => (
                      <TableRow key={p.name} className="border-border/50">
                        <TableCell className="font-medium text-foreground">{p.name}</TableCell>
                        <TableCell className="text-muted-foreground">{p.category}</TableCell>
                        <TableCell className="text-right font-heading">{p.units.toLocaleString()}</TableCell>
                        <TableCell className="text-right font-heading text-accent">{formatCurrency(p.revenue)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="font-heading text-base">Sales by category (detail)</CardTitle>
                <CardDescription>Revenue and order count per category</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-border/50">
                      <TableHead className="text-muted-foreground font-medium">Category</TableHead>
                      <TableHead className="text-muted-foreground font-medium text-right">Revenue</TableHead>
                      <TableHead className="text-muted-foreground font-medium text-right">Orders</TableHead>
                      <TableHead className="text-muted-foreground font-medium text-right">Share</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {salesByCategory.map((c) => (
                      <TableRow key={c.category} className="border-border/50">
                        <TableCell className="font-medium text-foreground">{c.category}</TableCell>
                        <TableCell className="text-right font-heading">{formatCurrency(c.revenue)}</TableCell>
                        <TableCell className="text-right font-heading">{c.orders}</TableCell>
                        <TableCell className="text-right text-muted-foreground">{c.share}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-heading text-base">Revenue & Orders (6 months)</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area type="monotone" dataKey="revenue" stroke="var(--color-revenue)" fill="var(--color-revenue)" fillOpacity={0.15} strokeWidth={2} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-heading text-base">On-Time Delivery Rate (This Week)</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <BarChart data={deliveryPerformance}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="onTime" fill="var(--color-onTime)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="late" fill="var(--color-late)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="regions">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-heading text-base">Deliveries by Region</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row items-center gap-8">
                  <div className="h-[250px] w-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={regionData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                          {regionData.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3">
                    {regionData.map((r) => (
                      <div key={r.name} className="flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: r.color }} />
                        <span className="text-sm">{r.name}</span>
                        <span className="text-sm font-heading font-semibold ml-auto">{r.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
