import { FreelancerDashboard } from "@/components/dashboard/freelancer-dashboard";
import { ClientDashboard } from "@/components/dashboard/client-dashboard";
import { users } from "@/lib/data";

export default function DashboardPage() {
  // In a real app, you'd get the current user from your auth provider
  const currentUser = users[0]; // Mocking as a freelancer
  // const currentUser = users[1]; // Mocking as a client

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h2>
      </div>
      {currentUser.role === 'freelancer' ? <FreelancerDashboard /> : <ClientDashboard />}
    </div>
  );
}
