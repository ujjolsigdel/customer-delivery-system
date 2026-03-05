import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bell, Package, Truck, User, Settings, CheckCheck, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { notifications } from "@/data/mockData";

const typeConfig = {
  order: { icon: Package, label: "Order", className: "bg-primary/10 text-primary" },
  delivery: { icon: Truck, label: "Delivery", className: "bg-accent/10 text-accent" },
  customer: { icon: User, label: "Customer", className: "bg-success/10 text-success" },
  system: { icon: Settings, label: "System", className: "bg-muted text-muted-foreground" },
};

export default function Notifications() {
  const [items, setItems] = useState(notifications);
  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const remove = (id) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Notifications</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {unreadCount > 0 ? `${unreadCount} unread` : "All caught up."}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" className="gap-2" onClick={markAllRead}>
              <CheckCheck className="h-4 w-4" />
              Mark all as read
            </Button>
          )}
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="font-heading text-base flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-foreground" />
              Recent activity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[480px]">
              <div className="divide-y divide-border">
                {items.length === 0 ? (
                  <div className="p-8 text-center text-sm text-muted-foreground">
                    No notifications yet.
                  </div>
                ) : (
                  items.map((n) => {
                    const config = typeConfig[n.type] || typeConfig.system;
                    const Icon = config.icon;
                    return (
                      <div
                        key={n.id}
                        className={`flex gap-4 p-4 transition-colors hover:bg-muted/50 ${!n.read ? "bg-primary/5" : ""}`}
                      >
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${config.className}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-medium text-sm text-foreground">{n.title}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                            </div>
                            {!n.read && (
                              <Badge variant="secondary" className="shrink-0 text-[10px]">New</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-[10px] text-muted-foreground">{n.time}</span>
                            {n.link && (
                              <Link
                                to={n.link}
                                className="text-xs text-accent hover:underline"
                                onClick={() => markRead(n.id)}
                              >
                                View →
                              </Link>
                            )}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 ml-auto text-muted-foreground hover:text-destructive"
                              onClick={() => remove(n.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
