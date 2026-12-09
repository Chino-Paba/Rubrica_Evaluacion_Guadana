import { createFileRoute } from "@tanstack/react-router";
import { EtoApp } from "@/components/eto-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <EtoApp />;
}
