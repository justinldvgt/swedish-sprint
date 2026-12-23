import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, Flame, Headphones, Layers, LogOut, Mic, Milestone, PenLine, Sun } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import { supabase } from "@/integrations/supabase/client";
import { currentStreak } from "@/lib/progress";

const items = [
  { to: "/today", label: "Today", icon: Sun },
  { to: "/path", label: "Path", icon: Milestone },
  { to: "/words", label: "Words", icon: Layers },
  { to: "/grammar", label: "Grammar", icon: PenLine },
  { to: "/reading", label: "Reading", icon: BookOpen },
  { to: "/listen", label: "Listen", icon: Headphones },
  { to: "/speak", label: "Speak", icon: Mic },
] as const;

export function Wordmark() {
  return (
    <span className="font-display text-2xl font-semibold tracking-tight text-primary">
      lagom<span className="text-sun">.</span>
    </span>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { state, today } = useProgress();
  const streak = currentStreak(state, today);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-4">
          <Link to="/today" aria-label="Lagom home">
            <Wordmark />
          </Link>
          <nav className="hidden flex-1 items-center gap-1 md:flex" aria-label="Main">
            {items.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "bg-secondary text-secondary-foreground" }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span
              className="flex items-center gap-1 rounded-full bg-sun px-3 py-1 text-sm font-semibold text-sun-foreground"
              title="Days in a row"
            >
              <Flame className="size-4" aria-hidden="true" />
              {streak}
              <span className="sr-only"> day streak</span>
            </span>
            <span className="text-sm font-semibold tabular-nums">{state.xp} XP</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Sign out"
              onClick={() => void signOut()}
            >
              <LogOut />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>

      <nav
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-7 border-t bg-card md:hidden"
        aria-label="Main"
      >
        {items.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            <Icon className="size-5" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">{title}</h1>
      {children ? <p className="mt-2 max-w-2xl text-muted-foreground">{children}</p> : null}
    </div>
  );
}

export function Panel({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-2xl border bg-card p-5 shadow-card sm:p-7 ${className}`}>{children}</div>
  );
}
