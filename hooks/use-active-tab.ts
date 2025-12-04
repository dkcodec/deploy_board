"use client";
import { usePathname } from "next/navigation";

export function useActiveTab() {
  const pathname = usePathname();

  return pathname;
}
