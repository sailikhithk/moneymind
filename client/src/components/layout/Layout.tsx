import { useState } from "react";
import { AppSidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { PerplexityAttribution } from "@/components/PerplexityAttribution";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="teak-bg flex h-screen w-full overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden md:flex h-full">
        <AppSidebar />
      </div>

      {/* Mobile sidebar as Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-[280px] border-0">
          <AppSidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 h-full">
        <TopBar onMobileMenuToggle={() => setMobileOpen(true)} />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          {children}
          <footer className="px-6 py-4 border-t border-white/5 mt-8">
            <PerplexityAttribution />
          </footer>
        </main>
      </div>
    </div>
  );
}
