"use client";

import { usePathname } from "next/navigation";
import { AppLayout } from "./app-layout";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();

  // Don't use AppLayout for auth pages
  if (pathname.startsWith("/auth")) {
    return <>{children}</>;
  }

  return <AppLayout>{children}</AppLayout>;
}
