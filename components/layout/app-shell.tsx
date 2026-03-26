import React from "react";
import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";

interface AppShellProps {
  children: React.ReactNode;
  user?: { email?: string };
}

export function AppShell({ children, user }: AppShellProps) {
  return (
    <div className="h-screen max-h-screen overflow-hidden bg-shell flex items-start justify-center p-4 md:p-6">
      <div className="w-full max-w-[1400px] bg-shell rounded-shell shadow-shell h-[calc(100vh-32px)] md:h-[calc(100vh-48px)] flex overflow-hidden">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0 min-h-0">
          <AppHeader user={user} />
          <main className="flex-1 min-h-0 p-6 md:p-8 overflow-y-auto">{children}</main>
        </div>
      </div>
    </div>
  );
}
