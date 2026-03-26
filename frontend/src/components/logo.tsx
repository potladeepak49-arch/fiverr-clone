import Link from "next/link";
import { Briefcase } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Briefcase className="h-6 w-6 text-primary" />
      <span className="font-bold font-headline text-xl">FreelanceHub</span>
    </Link>
  );
}
