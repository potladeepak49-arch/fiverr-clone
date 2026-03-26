import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Bid, Project } from "@/lib/types";
import { Badge } from "../ui/badge";

type RecentBidsProps = {
    bids: Bid[];
    projects: Project[];
};

export function RecentBids({ bids, projects }: RecentBidsProps) {
  const getProjectTitle = (projectId: string) => {
    return projects.find(p => p.id === projectId)?.title || 'Unknown Project';
  }

  return (
    <div className="space-y-4">
      {bids.map((bid) => (
        <div key={bid.id} className="flex items-center">
            <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{getProjectTitle(bid.projectId)}</p>
                <p className="text-sm text-muted-foreground">
                    Status: <Badge variant={bid.status === 'accepted' ? 'default' : 'secondary'} className="ml-1">{bid.status}</Badge>
                </p>
            </div>
            <div className="ml-auto font-medium">${bid.amount}</div>
        </div>
      ))}
    </div>
  );
}
