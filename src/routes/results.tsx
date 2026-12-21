import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/results")({
  beforeLoad: () => {
    // Old address: moved permanently to /training.
    throw redirect({ to: "/training", statusCode: 301 });
  },
});
