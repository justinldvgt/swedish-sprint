import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { dayKey, normalizeState, type ProgressState } from "@/lib/progress";

type ProgressValue = {
  state: ProgressState;
  today: string;
  update: (change: (current: ProgressState) => ProgressState) => void;
};

const ProgressContext = createContext<ProgressValue | null>(null);

export function ProgressProvider({ userId, children }: { userId: string; children: ReactNode }) {
  const queryClient = useQueryClient();
  const queryKey = useMemo(() => ["progress", userId] as const, [userId]);
  const [today] = useState(() => dayKey(new Date()));

  const query = useQuery({
    queryKey,
    staleTime: Infinity,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("learning_progress")
        .select("state")
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      return normalizeState(data?.state);
    },
  });

  const { mutate: save } = useMutation({
    mutationFn: async (state: ProgressState) => {
      const { error } = await supabase.from("learning_progress").upsert({
        user_id: userId,
        state: state as unknown as NonNullable<Json>,
        updated_at: new Date().toISOString(),
      });
      if (error) throw error;
    },
    onError: () => toast.error("Couldn't save your progress. Check your connection."),
  });

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<ProgressState | null>(null);

  const flush = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    if (pending.current) {
      save(pending.current);
      pending.current = null;
    }
  }, [save]);

  useEffect(() => flush, [flush]);

  const update = useCallback<ProgressValue["update"]>(
    (change) => {
      const current = queryClient.getQueryData<ProgressState>(queryKey);
      if (!current) return;
      const next = change(current);
      if (next === current) return;
      queryClient.setQueryData(queryKey, next);
      pending.current = next;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush, 500);
    },
    [queryClient, queryKey, flush],
  );

  if (query.isPending) {
    return <p className="py-24 text-center text-muted-foreground">Loading your progress…</p>;
  }
  if (query.isError) {
    return (
      <div className="py-24 text-center">
        <p className="text-muted-foreground">Your progress didn't load.</p>
        <Button className="mt-4" onClick={() => void query.refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <ProgressContext.Provider value={{ state: query.data, today, update }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useProgress must be used inside ProgressProvider");
  return value;
}
