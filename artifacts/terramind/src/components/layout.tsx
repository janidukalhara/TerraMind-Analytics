import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Activity, Database, History, TerminalSquare, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logoImg from "@assets/Screenshot_2026-05-29_101554_1780030627503.png";
import { motion, AnimatePresence } from "framer-motion";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Activity },
  { name: "AI Test Lab", href: "/test-engine", icon: TerminalSquare },
  { name: "Predictions", href: "/predictions", icon: Database },
  { name: "Events Log", href: "/events", icon: History },
];

function NavLinks({ onNav }: { onNav?: () => void }) {
  const [location] = useLocation();
  return (
    <nav className="space-y-1">
      {navigation.map((item) => {
        const isActive = location === item.href;
        return (
          <Link key={item.name} href={item.href} onClick={onNav} className="block">
            <div className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors group",
              isActive
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent"
            )}>
              <item.icon className={cn("h-4 w-4 shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              {item.name}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}

function LogoMark({ size = 42 }: { size?: number }) {
  return (
    <div
      className="shrink-0 overflow-hidden"
      style={{
        width: size, height: size, borderRadius: "50%",
        border: "1.5px solid rgba(6,182,212,0.40)",
        boxShadow: "0 0 10px rgba(6,182,212,0.22)",
      }}
    >
      <img src={logoImg} alt="TerraMind" className="w-full h-full object-cover" draggable={false} />
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden text-foreground">

      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex w-64 border-r border-border bg-card flex-col shrink-0">
        <div className="h-20 flex items-center px-5 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <LogoMark size={42} />
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-sm tracking-widest uppercase leading-none text-foreground group-hover:text-primary transition-colors truncate">TERRAMIND</span>
              <span className="text-[0.6rem] text-muted-foreground uppercase tracking-wider mt-0.5">Analytics</span>
            </div>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4">
          <div className="text-[0.62rem] font-mono text-muted-foreground mb-4 px-2 uppercase tracking-wider">Modules</div>
          <NavLinks />
        </div>

        <div className="p-4 border-t border-border">
          <div className="bg-muted/50 rounded-md p-3 border border-border">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[0.6rem] font-mono text-muted-foreground uppercase">System Status</span>
            </div>
            <div className="text-xs text-foreground font-medium">All engines nominal</div>
          </div>
        </div>
      </aside>

      {/* ── Mobile drawer overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 w-72 bg-card border-r border-border z-50 flex flex-col md:hidden"
            >
              <div className="h-16 flex items-center justify-between px-5 border-b border-border">
                <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-3">
                  <LogoMark size={36} />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm tracking-widest uppercase leading-none">TERRAMIND</span>
                    <span className="text-[0.6rem] text-muted-foreground uppercase tracking-wider mt-0.5">Analytics</span>
                  </div>
                </Link>
                <button onClick={() => setMobileOpen(false)} className="text-muted-foreground hover:text-foreground p-1 rounded">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 px-4">
                <div className="text-[0.62rem] font-mono text-muted-foreground mb-4 px-2 uppercase tracking-wider">Modules</div>
                <NavLinks onNav={() => setMobileOpen(false)} />
              </div>

              <div className="p-4 border-t border-border">
                <div className="bg-muted/50 rounded-md p-3 border border-border">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[0.6rem] font-mono text-muted-foreground uppercase">System Status</span>
                  </div>
                  <div className="text-xs text-foreground font-medium">All engines nominal</div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Main area ── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <header className="h-14 flex items-center justify-between px-4 border-b border-border bg-card/60 backdrop-blur-sm sticky top-0 z-30 md:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="text-muted-foreground hover:text-foreground p-1 rounded"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2">
            <LogoMark size={30} />
            <span className="font-bold text-sm tracking-widest uppercase">TERRAMIND</span>
          </Link>
          <div className="w-7" />
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
