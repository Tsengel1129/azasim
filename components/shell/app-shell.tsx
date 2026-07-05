"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Search, LogOut, User, Settings } from "lucide-react";
import { Logo } from "@/components/logo";
import { navItems } from "@/components/shell/nav-items";
import { hasSession, logout } from "@/lib/session";
import { mockUser, notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-16 flex-col border-r border-sidebar-border bg-sidebar lg:w-64">
      <div className="flex h-16 items-center justify-center border-b border-sidebar-border px-2 lg:justify-start lg:px-4">
        <Link href="/dashboard" aria-label="AZA Sim — Dashboard">
          <span className="hidden lg:block">
            <Logo variant="full" dark />
          </span>
          <span className="block lg:hidden">
            <Logo variant="mark" markSize={36} />
          </span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-2 lg:p-3">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={cn(
                "relative flex items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium transition-colors lg:justify-start lg:px-3",
                active
                  ? "bg-sidebar-accent text-gold-bright"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              {active && (
                <span
                  aria-hidden
                  className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-gold-bright"
                />
              )}
              <Icon className={cn("size-5 shrink-0", active && "text-gold")} />
              <span className="hidden truncate lg:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="hidden border-t border-sidebar-border p-4 lg:block">
        <p className="text-xs leading-relaxed text-platinum/50">
          Алтан Боломж. Гэрэлт Ирээдүй. Тасралтгүй Өсөлт.
        </p>
      </div>
    </aside>
  );
}

function Topbar() {
  const router = useRouter();
  const unread = notifications.filter((n) => n.unread).length;

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-card/95 px-4 backdrop-blur lg:px-6">
      <div className="relative hidden max-w-sm flex-1 md:block">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Хайх…"
          className="pl-9"
          aria-label="Хайх"
          readOnly
        />
      </div>
      <div className="flex-1 md:hidden" />
      <DropdownMenu>
        <DropdownMenuTrigger
          className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Мэдэгдэл"
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
              {unread}
            </span>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          <DropdownMenuLabel>Мэдэгдэл</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {notifications.map((n) => (
            <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 py-2.5">
              <span className={cn("text-sm leading-snug", n.unread && "font-semibold")}>
                {n.title}
              </span>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Хэрэглэгчийн цэс">
          <Avatar className="size-9 border-2 border-gold/60">
            <AvatarFallback className="bg-primary text-sm font-semibold text-primary-foreground">
              {mockUser.initials}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="flex flex-col">
            <span>{mockUser.name}</span>
            <span className="flex items-center gap-1.5 pt-1">
              <Badge className="bg-accent text-accent-foreground hover:bg-accent">
                {mockUser.plan}
              </Badge>
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>
            <User className="size-4" /> Профайл
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            <Settings className="size-4" /> Тохиргоо
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} variant="destructive">
            <LogOut className="size-4" /> Гарах
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    if (!hasSession()) {
      router.replace("/login");
    } else {
      setReady(true);
    }
  }, [router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950">
        <Logo variant="mark" markSize={56} className="animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="pl-16 lg:pl-64">
        <Topbar />
        <main>{children}</main>
      </div>
    </div>
  );
}
