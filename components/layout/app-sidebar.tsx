"use client";

import { cn } from "@/lib/utils/cn";
import { FileText, History, LayoutDashboard, PlusCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/templates", label: "Templates", icon: FileText },
  { href: "/documents", label: "Documentos", icon: History },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-border flex flex-col shrink-0">
      <div className="p-6 border-b border-border">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" strokeWidth={1.5} />
          </div>
          <span className="font-display text-lg font-bold text-text-primary tracking-tight">
            Geradocs
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg font-body text-sm font-medium transition-all duration-[150ms] ease-out",
                isActive
                  ? "bg-accent text-white shadow-sm"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-3",
              )}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Link
          href="/templates"
          className="flex items-center gap-2 px-3 py-2.5 rounded-btn bg-linear-to-b from-primary to-black text-white text-sm font-semibold font-body shadow-btn hover:-translate-y-px hover:shadow-btn-hover transition-all duration-[220ms] justify-center"
        >
          <PlusCircle className="w-4 h-4" strokeWidth={1.5} />
          Novo Documento
        </Link>
      </div>
    </aside>
  );
}
