import { createFileRoute, redirect } from "@tanstack/react-router";

// The Business OS page was retired. Keep old links working by sending
// visitors (and crawlers) to Ventures.
export const Route = createFileRoute("/work")({
  beforeLoad: () => {
    throw redirect({ to: "/ventures", statusCode: 301 });
  },
});
