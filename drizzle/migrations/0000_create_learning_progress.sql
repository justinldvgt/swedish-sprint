CREATE TABLE public.learning_progress (
  user_id uuid PRIMARY KEY DEFAULT auth.uid(),
  state jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON public.learning_progress TO authenticated;
GRANT ALL ON public.learning_progress TO service_role;

ALTER TABLE public.learning_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Learners read own progress" ON public.learning_progress
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Learners create own progress" ON public.learning_progress
  FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Learners update own progress" ON public.learning_progress
  FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));