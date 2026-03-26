import {
  CreditCard,
  FileText,
  History,
  LayoutDashboard,
  User,
  type LucideIcon,
} from "lucide-react";

export type AppNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const appNavItems: AppNavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/templates", label: "Templates", icon: FileText },
  { href: "/documents", label: "Documentos", icon: History },
  { href: "/profile", label: "Perfil", icon: User },
  { href: "/plans", label: "Planos", icon: CreditCard },
];

