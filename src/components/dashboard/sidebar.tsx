"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  FileText, 
  Receipt, 
  Users, 
  LogOut,
  Settings,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Rate List", href: "/rates", icon: TrendingUp },
  { name: "Estimates", href: "/estimates", icon: FileText },
  { name: "Invoices", href: "/invoices", icon: Receipt },
  { name: "Customer Ledger", href: "/ledger", icon: Users },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full border-r bg-card text-card-foreground no-print">
      <div className="p-6 border-b">
        <div className="flex items-center gap-2 font-headline font-bold text-xl text-primary">
          <ShieldCheck className="w-8 h-8" />
          <span className="leading-tight">AWAN<br/><span className="text-xs text-muted-foreground font-normal tracking-widest">ALUMINUM</span></span>
        </div>
      </div>
      
      <ScrollArea className="flex-1 px-4 py-4">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.name} href={item.href}>
                <span className={cn(
                  "group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}>
                  <item.icon className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-accent-foreground"
                  )} aria-hidden="true" />
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="p-4 border-t space-y-2">
        <div className="text-[10px] text-muted-foreground text-center uppercase tracking-tighter">
          Powered by <span className="font-bold">AAMIR ENGINEERING</span>
        </div>
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive" onClick={() => {}}>
          <LogOut className="mr-3 h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}