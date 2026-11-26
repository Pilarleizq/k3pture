
BEGIN;

-- Create personal library table
CREATE TABLE public.library_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL DEFAULT auth.uid()
        REFERENCES auth.users(id) ON DELETE CASCADE,

    external_id TEXT,
    source TEXT,

    type TEXT NOT NULL
        CHECK (type IN ('movie', 'tv', 'book')),

    title TEXT NOT NULL,
    poster_url TEXT,

    author TEXT,
    publisher TEXT,
    isbn TEXT,

    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'in_progress', 'completed')),

    rating NUMERIC(3,1)
        CHECK (rating BETWEEN 0 AND 10),

    start_date DATE,
    end_date DATE,

    notes TEXT,
    watched_with TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.library_items
ENABLE ROW LEVEL SECURITY;

-- Configure permissions
REVOKE ALL ON public.library_items FROM anon;

GRANT SELECT, INSERT, UPDATE, DELETE
ON public.library_items TO authenticated;

-- Create index
CREATE INDEX library_items_user_id_idx
ON public.library_items (user_id);

-- SELECT policy
CREATE POLICY "Users can view their own items"
ON public.library_items
FOR SELECT
TO authenticated
USING ((SELECT auth.uid()) = user_id);

-- INSERT policy
CREATE POLICY "Users can insert their own items"
ON public.library_items
FOR INSERT
TO authenticated
WITH CHECK ((SELECT auth.uid()) = user_id);

-- UPDATE policy
CREATE POLICY "Users can update their own items"
ON public.library_items
FOR UPDATE
TO authenticated
USING ((SELECT auth.uid()) = user_id)
WITH CHECK ((SELECT auth.uid()) = user_id);

-- DELETE policy
CREATE POLICY "Users can delete their own items"
ON public.library_items
FOR DELETE
TO authenticated
USING ((SELECT auth.uid()) = user_id);

COMMIT;
