import { Link, useLocation } from "wouter";
import { 
  ShieldAlert, 
  Mail, 
  MessageSquare, 
  User, 
  Bot, 
  LayoutDashboard,
  History,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Email Analysis", href: "/email", icon: Mail },
  { name: "Message Analysis", href: "/message", icon: MessageSquare },
  { name: "Account Analysis", href: "/account", icon: User },
  { name: "AI Security Chat", href: "/chat", icon: Bot },
  { name: "History", href: "/history", icon: History },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="flex h-full w-64 flex-col bg-card/50 backdrop-blur-xl border-r border-border/50">
      <div className="flex h-16 items-center gap-2 px-6 border-b border-border/50">
        <ShieldCheck className="h-8 w-8 text-primary animate-pulse" />
        <span className="text-xl font-bold tracking-wider font-display text-white">
          PHISH<span className="text-primary">GUARD</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-6">
        {navigation.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "group flex items-center px-3 py-3 text-sm font-medium rounded-md transition-all duration-200 cursor-pointer relative overflow-hidden",
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 h-full w-1 bg-primary shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                )}
                <Icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
                  )}
                />
                {item.name}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="glass-panel p-4 rounded-lg bg-black/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
            <span className="text-xs font-mono text-muted-foreground">SYSTEM ONLINE</span>
          </div>
          <p className="text-[10px] text-muted-foreground font-mono">
            v2.4.0-SECURITY_BUILD
            <br />
            PROTECTION ACTIVE
          </p>
        </div>
      </div>
    </div>
  );
}
