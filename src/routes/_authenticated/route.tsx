import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";
import { ProgressProvider } from "@/hooks/use-progress";
import { supabase } from "@/integrations/supabase/client";

// The session lives in the browser, so this subtree renders client-side only.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    return { userId: data.user.id };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { userId } = Route.useRouteContext();
  return (
    <ProgressProvider userId={userId}>
      <AppShell>
        <Outlet />
      </AppShell>
    </ProgressProvider>
  );
}
