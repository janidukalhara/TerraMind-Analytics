import { Link, useLocation } from "wouter";
import { Activity, Database, History, TerminalSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import logoImg from "@assets/Screenshot_2026-05-29_101554_1780030627503.png";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Activity },
  { name: "AI Test Lab", href: "/test-engine", icon: TerminalSquare },
  { name: "Predictions", href: "/predictions", icon: Database },
  { name: "Events Log", href: "/events", icon: History },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col hidden md:flex">
        <div className="h-20 flex items-center px-5 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            {/* Circle-masked logo */}
            <div
              className="shrink-0 overflow-hidden"
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: "1.5px solid rgba(6,182,212,0.40)",
                boxShadow: "0 0 10px rgba(6,182,212,0.25)",
              }}
            >
              <img
                src={logoImg}
                alt="TerraMind"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-widest uppercase leading-none text-foreground group-hover:text-primary transition-colors">
                TERRAMIND
              </span>
              <span className="text-[0.62rem] text-muted-foreground uppercase tracking-wider mt-0.5">
                Analytics
              </span>
            </div>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4">
          <div className="text-xs font-mono text-muted-foreground mb-4 px-2 uppercase tracking-wider">Modules</div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href} className="block">
                  <div
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors group",
                      isActive
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent"
                    )}
                  >
                    <item.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                    {item.name}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-border">
          <div className="bg-muted/50 rounded-md p-3 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-mono text-muted-foreground uppercase">System Status</span>
            </div>
            <div className="text-xs text-foreground font-medium">All engines nominal</div>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="flex flex-col flex-1 min-w-0">
        <header className="h-16 flex items-center px-5 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10 md:hidden">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div
              className="overflow-hidden"
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "1.5px solid rgba(6,182,212,0.40)",
              }}
            >
              <img src={logoImg} alt="TerraMind" className="w-full h-full object-cover" draggable={false} />
            </div>
            <span className="font-bold text-sm tracking-widest uppercase text-foreground">TERRAMIND</span>
          </Link>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
