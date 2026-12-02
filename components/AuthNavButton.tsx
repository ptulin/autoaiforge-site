"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase-client";

/** Header Login / My Profile button. Reads the session in the browser so the
 *  root layout stays static and pages can be served from the cache. */
export default function AuthNavButton() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase.auth
      .getSession()
      .then(({ data }) => setLoggedIn(!!data.session?.user))
      .catch(() => {});
  }, []);

  return (
    <Link
      href={loggedIn ? "/profile" : "/login"}
      className="text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg transition-colors"
    >
      {loggedIn ? "My Profile" : "Login"}
    </Link>
  );
}
