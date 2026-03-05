import { DashboardResults } from "@/components/launch-lens/dashboard/dashboard-results";
import { DashboardNavbar } from "@/components/launch-lens/dashboard/dashboard-navbar";

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <DashboardNavbar/>
      <DashboardResults />
    </main>
  );
}