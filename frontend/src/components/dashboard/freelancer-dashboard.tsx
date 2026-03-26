import { DollarSign, Zap, CheckCircle, Clock } from "lucide-react";
import { StatCard } from "./stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Overview } from "./overview";
import { RecentBids } from "./recent-bids";
import { bids, projects } from "@/lib/data";

export function FreelancerDashboard() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Bids" value="15" icon={<Zap className="h-4 w-4 text-muted-foreground" />} description="2 more than last month" />
        <StatCard title="Accepted Projects" value="4" icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />} description="1 more than last month" />
        <StatCard title="Earnings (This Month)" value="$2,350" icon={<DollarSign className="h-4 w-4 text-muted-foreground" />} description="+15% from last month" />
        <StatCard title="Success Rate" value="85%" icon={<Clock className="h-4 w-4 text-muted-foreground" />} description="Based on completed projects" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Monthly Earnings</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <Overview />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">My Bids</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentBids bids={bids} projects={projects} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
