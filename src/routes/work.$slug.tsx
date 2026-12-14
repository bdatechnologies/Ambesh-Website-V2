import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { getEngagementByLegacySlug } from "@/lib/engagements";

// Former /work/{slug} engagement addresses move to /training/{slug}.
export const Route = createFileRoute("/work/$slug")({
  beforeLoad: ({ params }) => {
    const e = getEngagementByLegacySlug(params.slug);
    if (!e) throw notFound();
    throw redirect({ to: "/training/$slug", params: { slug: e.slug }, statusCode: 301 });
  },
});
