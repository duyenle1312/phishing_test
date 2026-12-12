import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/dashboardAuth";
import { TEMPLATES } from "@/lib/templates";
import DashboardClient from "@/components/dashboard/dashboard-client";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  if (!(await isAuthenticated())) {
    redirect("/dashboard/login?next=/dashboard");
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || "hello@rilaglobal.com";

  return <DashboardClient templates={TEMPLATES} senderEmail={senderEmail} />;
}
