
BEGIN;

-- Add missing content information

ALTER TABLE public.library_items
ADD COLUMN IF NOT EXISTS description TEXT,
ADD COLUMN IF NOT EXISTS release_date TEXT,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ
    NOT NULL DEFAULT NOW();


-- Adapt rating to a five-star system

ALTER TABLE public.library_items
DROP CONSTRAINT library_items_rating_check;

ALTER TABLE public.library_items
ADD CONSTRAINT library_items_rating_check
CHECK (rating IN (1, 2, 3, 4, 5));


-- Automatically update the modification date

CREATE OR REPLACE FUNCTION public.set_library_item_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;


CREATE TRIGGER library_items_updated_at
BEFORE UPDATE ON public.library_items
FOR EACH ROW
EXECUTE FUNCTION public.set_library_item_updated_at();

COMMIT;
