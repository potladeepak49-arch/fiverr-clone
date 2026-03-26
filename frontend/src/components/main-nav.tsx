import Link from "next/link";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore Projects" },
  { href: "/freelancers", label: "Freelancers" },
  { href: "/messages", label: "Messages" },
];

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm font-medium transition-colors text-muted-foreground hover:text-primary"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
