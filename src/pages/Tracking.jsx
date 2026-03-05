import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Clock, Navigation } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { trackingData } from "@/data/mockData";

export default function Tracking() {
  const [search, setSearch] = useState("");
  const filtered = trackingData.filter((t) =>
    t.id.toLowerCase().includes(search.toLowerCase()) || t.customer.toLowerCase().includes(search.toLowerCase())
  );
  const [selected, setSelected] = useState(() => trackingData[0] ?? null);
  const current = selected && filtered.some((t) => t.id === selected.id) ? selected : filtered[0] ?? null;

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Live Tracking</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time delivery tracking and updates.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search tracking..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            {filtered.map((t) => (
              <Card
                key={t.id}
                className={`border-none shadow-sm cursor-pointer transition-all hover:shadow-md ${current?.id === t.id ? "ring-2 ring-accent" : ""}`}
                onClick={() => setSelected(t)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Link to={`/orders/${t.id}`} className="font-heading font-semibold text-sm text-accent hover:underline" onClick={(e) => e.stopPropagation()}>
                      {t.id}
                    </Link>
                    <Badge variant="outline" className="text-[10px] bg-accent/10 text-accent border-accent/20">Live</Badge>
                  </div>
                  <Link to={`/customers/${t.customerId}`} className="text-sm hover:text-accent hover:underline" onClick={(e) => e.stopPropagation()}>
                    {t.customer}
                  </Link>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3" /> {t.location}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">Updated {t.lastUpdate}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-4">
            {current ? (
              <>
                <Card className="border-none shadow-sm">
                  <CardContent className="p-0">
                    <div className="h-64 bg-muted rounded-t-lg flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        <Navigation className="h-10 w-10 mx-auto mb-2 opacity-40" />
                        <p className="text-sm font-medium">Map View</p>
                        <p className="text-xs">Live GPS tracking visualization</p>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-heading font-semibold text-sm">
                          <Link to={`/orders/${current.id}`} className="text-accent hover:underline">{current.id}</Link>
                          {" · "}
                          <Link to={`/customers/${current.customerId}`} className="hover:text-accent hover:underline">{current.customer}</Link>
                        </p>
                        <p className="text-xs text-muted-foreground">Driver: {current.driver}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-accent font-medium">
                        <MapPin className="h-3 w-3" /> {current.location}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle className="font-heading text-base">Delivery Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {current.timeline.map((event, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`h-3 w-3 rounded-full ${i === current.timeline.length - 1 ? "bg-accent" : "bg-muted-foreground/30"}`} />
                            {i < current.timeline.length - 1 && <div className="w-px flex-1 bg-border" />}
                          </div>
                          <div className="pb-4">
                            <p className="text-sm font-medium">{event.event}</p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {event.time}</span>
                              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {event.location}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="border-none shadow-sm">
                <CardContent className="py-12 text-center text-muted-foreground">
                  <Search className="h-10 w-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm font-medium">No tracking selected</p>
                  <p className="text-xs">Search and select a delivery to view details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
