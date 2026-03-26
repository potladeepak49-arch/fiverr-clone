import {
    LayoutDashboard,
    FileText,
    Briefcase,
    MessageSquare,
    User,
    Settings,
    LifeBuoy,
} from "lucide-react";
import Link from "next/link";
  
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
  
const sidebarNavItems = [
    { title: "Dashboard", href: "/dashboard", icon: <LayoutDashboard /> },
    { title: "My Bids", href: "#", icon: <FileText /> },
    { title: "Active Projects", href: "#", icon: <Briefcase /> },
    { title: "Messages", href: "#", icon: <MessageSquare /> },
    { title: "Profile", href: "/profile", icon: <User /> },
    { title: "Settings", href: "#", icon: <Settings /> },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
      <div className="min-h-screen w-full">
        <div className="flex min-h-screen w-full">
            <aside className="hidden w-64 flex-col border-r bg-card md:flex">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex-1 overflow-auto py-2">
                        <nav className="grid items-start px-4 text-sm font-medium">
                            {sidebarNavItems.map((item) => (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                                        "aria-[current=page]:bg-muted aria-[current=page]:text-primary"
                                    )}
                                >
                                    {item.icon}
                                    {item.title}
                                </Link>
                            ))}
                        </nav>
                    </div>
                    <div className="mt-auto p-4">
                        <Button size="sm" className="w-full gap-2">
                            <LifeBuoy className="w-4 h-4" /> Help & Support
                        </Button>
                    </div>
                </div>
            </aside>
            <div className="flex flex-1 flex-col">{children}</div>
        </div>
      </div>
    );
  }
  