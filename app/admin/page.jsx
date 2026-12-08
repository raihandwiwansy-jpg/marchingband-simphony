import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { AdminDashboard } from "@/components/admin-dashboard";

export const metadata = { title: "Dashboard Administrator", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const [settings, training, announcements, organization, members, gallery] = await Promise.all([
    getContent("settings"),
    getContent("training"),
    getContent("announcements"),
    getContent("organization"),
    getContent("members"),
    getContent("gallery")
  ]);
  return <AdminDashboard initialContent={{
    settings,
    training,
    announcements,
    organization,
    members,
    gallery
  }} />;
}
