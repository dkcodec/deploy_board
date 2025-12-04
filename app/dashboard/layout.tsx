import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarHeader } from "@/components/sidebar-header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex flex-col flex-1 p-2 bg-primary">
        <SidebarHeader />
        <section className="flex flex-col flex-1 bg-secondary rounded-lg p-2">
          {children}
        </section>
      </main>
    </SidebarProvider>
  );
}
