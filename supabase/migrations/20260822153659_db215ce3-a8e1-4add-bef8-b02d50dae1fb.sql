ALTER TABLE public.whatsapp_finance_users ADD COLUMN IF NOT EXISTS whatsapp_cycle_day smallint NULL;
ALTER TABLE public.whatsapp_finance_users DROP CONSTRAINT IF EXISTS whatsapp_cycle_day_range;
ALTER TABLE public.whatsapp_finance_users ADD CONSTRAINT whatsapp_cycle_day_range CHECK (whatsapp_cycle_day IS NULL OR (whatsapp_cycle_day BETWEEN 1 AND 28));