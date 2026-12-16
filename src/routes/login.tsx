import { createFileRoute } from "@tanstack/react-router";
import { DashboardRedirect } from "@/components/DashboardRedirect";

export const Route = createFileRoute("/login")({
  component: () => <DashboardRedirect path="/login" />,
});
