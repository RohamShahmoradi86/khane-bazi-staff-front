"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import SiteMenu from "@/components/SiteMenu";

export default function PublicChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <SiteMenu />
      {children}
    </>
  );
}
