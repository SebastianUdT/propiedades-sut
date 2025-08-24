"use client";

import Navbar from "@/components/navbar";
import { usePathname } from "next/navigation";

export default function NavbarWrapper() {
  const pathname = usePathname();
  const hideNavbar = pathname === "/login" || pathname === "/register";

  if (hideNavbar) return null;

  return <Navbar />;
}
