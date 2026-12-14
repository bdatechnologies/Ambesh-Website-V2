import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables. Check your .env file.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ContentItem {
  id: string;
  page: string;        // e.g. "home", "about", "services"
  section: string;     // e.g. "hero", "stats", "testimonials"
  key: string;         // e.g. "heading", "subheading", "body"
  value: string;       // the actual text content
  updated_at: string;
}

// ─── Auth helpers ─────────────────────────────────────────────────────────────

export async function adminLogin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error };
}

export async function adminLogout() {
  return await supabase.auth.signOut();
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

// ─── Content helpers ──────────────────────────────────────────────────────────

type PageContent = Record<string, Record<string, string>>;

async function fetchPageContent(page: string): Promise<PageContent | null> {
  try {
    const { data, error } = await supabase.from("site_content").select("*").eq("page", page);
    if (error || !data) {
      if (error) console.error("Error fetching content:", error);
      return null;
    }
    // Shape: { section: { key: value } }
    const shaped: PageContent = {};
    for (const item of data as ContentItem[]) {
      if (!shaped[item.section]) shaped[item.section] = {};
      shaped[item.section][item.key] = item.value;
    }
    return shaped;
  } catch (err) {
    console.error("Error fetching content:", err);
    return null;
  }
}

// Page content already fetched in this browser session, so moving between pages is instant.
const pageContentCache = new Map<string, PageContent>();

// Never hold up a page change for longer than this waiting on the database. If it is
// slower, the page renders with its built-in defaults and fills in once content arrives.
const CLIENT_WAIT_MS = 600;
const SERVER_WAIT_MS = 2000;

export async function getPageContent(page: string): Promise<PageContent> {
  const isClient = typeof window !== "undefined";
  const cached = pageContentCache.get(page);

  const refresh = fetchPageContent(page).then((fresh) => {
    if (fresh) pageContentCache.set(page, fresh);
    return fresh;
  });

  // Seen this page already: show it straight away and refresh quietly for next time.
  if (isClient && cached) return cached;

  const timeout = new Promise<null>((resolve) =>
    setTimeout(() => resolve(null), isClient ? CLIENT_WAIT_MS : SERVER_WAIT_MS),
  );
  return (await Promise.race([refresh, timeout])) ?? {};
}

export async function updateContent(id: string, value: string) {
  const { error } = await supabase
    .from("site_content")
    .update({ value, updated_at: new Date().toISOString() })
    .eq("id", id);
  return { error };
}

export async function getAllContent(): Promise<ContentItem[]> {
  const { data, error } = await supabase
    .from("site_content")
    .select("*")
    .order("page", { ascending: true });

  if (error) {
    console.error("Error fetching all content:", error);
    return [];
  }
  return data as ContentItem[];
}
