import { DashboardLayout } from "@/components/DashboardLayout";
import { MetricsCards } from "@/components/MetricsCards";
import { RecentOrders } from "@/components/RecentOrders";
import { DeliveryChart } from "@/components/DeliveryChart";
import { DeliveryStatus } from "@/components/DeliveryStatus";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-7xl">
        <div className="animate-in fade-in duration-500">
          <h1 className="text-2xl font-heading font-bold text-foreground tracking-tight">
            Good morning, Admin 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            Here's what's happening with your deliveries today.
          </p>
        </div>

        <MetricsCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DeliveryChart />
          </div>
          <DeliveryStatus />
        </div>

        <RecentOrders />
      </div>
    </DashboardLayout>
  );
};

export default Index;
