"use client";
import { SidebarTrigger } from "./ui/sidebar";
import { useActiveTab } from "@/hooks/use-active-tab";

export function SidebarHeader() {
  const activeTab = useActiveTab();
  return (
    <header className="flex items-center gap-2 pb-2">
      <SidebarTrigger className="text-white" />
      <h1 className="text-white">{activeTab}</h1>
    </header>
  );
}
