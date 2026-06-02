import type { Metadata } from "next";
import { DashboardShell } from "./components/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard — NexusAI Business OS",
  description: "AI-powered business dashboard with analytics, leads, automation, and Etsy research.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
