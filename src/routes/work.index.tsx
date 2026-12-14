import { createFileRoute, redirect } from "@tanstack/react-router";

// The engagement library now lives on the Training page.
export const Route = createFileRoute("/work/")({
  beforeLoad: () => {
    throw redirect({ to: "/training", hash: "engagements", statusCode: 301 });
  },
});
