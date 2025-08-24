"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/supabase/client";

type SBUser = {
  email: string | null;
  user_metadata?: { full_name?: string };
};

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const [user, setUser] = useState<SBUser | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { data } = await supabase.auth.getUser();
      if (mounted) setUser((data.user as any) ?? null);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser((session?.user as any) ?? null);
    });

    return () => {
      sub.subscription.unsubscribe();
      mounted = false;
    };
  }, [supabase]);

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/contactos", label: "Contactos" }, // puedes crear esta página después
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login"); // ajusta si tu login vive en otra ruta
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b rounded-b-xl">
      <nav className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <Link href="/dashboard" className="font-semibold text-lg">
            Propiedades
          </Link>

          <div className="flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm transition-colors ${
                  pathname === l.href
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-gray-700">
                  {user.user_metadata?.full_name || user.email}
                </span>
                <Button size="sm" variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => router.push("/login")}
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
