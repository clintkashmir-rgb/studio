"use client";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen bg-background w-full">
        <div className="w-64 flex-shrink-0 hidden md:block">
          <DashboardSidebar />
        </div>
        <main className="flex-1 w-full relative overflow-x-hidden">
          <div className="p-4 md:p-8">
            <div className="flex items-center gap-4 mb-8 no-print">
              <SidebarTrigger className="md:hidden" />
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold font-headline tracking-tight">Management System</h1>
                <p className="text-muted-foreground text-sm">Welcome back to Awan Aluminum ERP</p>
              </div>
            </div>
            {children}
          </div>
          <footer className="mt-auto py-8 text-center text-xs text-muted-foreground no-print border-t">
            &copy; {new Date().getFullYear()} Awan Aluminum. Software Managed by AAMIR ENGINEERING.
          </footer>
        </main>
      </div>
    </SidebarProvider>
  );
}