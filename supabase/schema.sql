BEGIN;
CREATE TABLE IF NOT EXISTS public.categories (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
 name text NOT NULL CHECK(length(trim(name)) BETWEEN 1 AND 80), color text NOT NULL DEFAULT '#3b82f6' CHECK(color ~ '^#[0-9A-Fa-f]{6}$'), created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id,name), UNIQUE(id,user_id));
CREATE TABLE IF NOT EXISTS public.schedule_blocks (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
 category_id uuid, title text NOT NULL CHECK(length(trim(title)) BETWEEN 1 AND 120), description text DEFAULT '', start_time timestamptz NOT NULL, end_time timestamptz NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), CHECK(end_time > start_time), FOREIGN KEY(category_id,user_id) REFERENCES public.categories(id,user_id) ON DELETE SET NULL (category_id));
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedule_blocks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage their own categories" ON public.categories;
CREATE POLICY "Users manage their own categories" ON public.categories FOR ALL TO authenticated USING ((SELECT auth.uid())=user_id) WITH CHECK ((SELECT auth.uid())=user_id);
DROP POLICY IF EXISTS "Users manage their own schedule blocks" ON public.schedule_blocks;
CREATE POLICY "Users manage their own schedule blocks" ON public.schedule_blocks FOR ALL TO authenticated USING ((SELECT auth.uid())=user_id) WITH CHECK ((SELECT auth.uid())=user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories, public.schedule_blocks TO authenticated;
CREATE INDEX IF NOT EXISTS categories_user_id_idx ON public.categories(user_id);
CREATE INDEX IF NOT EXISTS schedule_blocks_user_id_idx ON public.schedule_blocks(user_id);
CREATE INDEX IF NOT EXISTS schedule_blocks_start_time_idx ON public.schedule_blocks(start_time);
COMMIT;
