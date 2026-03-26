import { Briefcase, FileText, CheckCircle, Users } from "lucide-react";
import { StatCard } from "./stat-card";

export function ClientDashboard() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Projects Posted" value="12" icon={<Briefcase className="h-4 w-4 text-muted-foreground" />} />
        <StatCard title="Active Projects" value="3" icon={<FileText className="h-4 w-4 text-muted-foreground" />} />
        <StatCard title="Completed Projects" value="9" icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />} />
        <StatCard title="Bids Received" value="54" icon={<Users className="h-4 w-4 text-muted-foreground" />} />
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-lg font-semibold font-headline">My Projects</h3>
        <p className="text-muted-foreground">A table of client's projects would go here.</p>
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-lg font-semibold font-headline">Recent Bids</h3>
        <p className="text-muted-foreground">A table of recent bids on the client's projects would go here.</p>
      </div>
    </div>
  );
}
