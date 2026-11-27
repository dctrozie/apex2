import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function getAdminUser() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const cookieStore = cookies();
  const supabase = createServerClient(url, key, {
    cookies: {
      get(name) { return cookieStore.get(name)?.value; },
      set(name, value, options) { try { cookieStore.set(name, value, options); } catch {} },
      remove(name, options) { try { cookieStore.set(name, "", { ...options, maxAge: 0 }); } catch {} }
    }
  });
  const { data: { user } } = await supabase.auth.getUser();
  const allowed = (process.env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  if (!user?.email || !allowed.includes(user.email.toLowerCase())) return null;
  return user;
}
