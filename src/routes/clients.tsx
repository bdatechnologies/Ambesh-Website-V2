import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/clients")({
  beforeLoad: () => {
    // Old address: moved permanently to /training.
    throw redirect({ to: "/training", statusCode: 301 });
  },
  component: () => null,
});
