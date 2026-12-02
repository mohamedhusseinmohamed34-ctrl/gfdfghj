-- Khidma's restricted Express backend database role.
-- Run after 000_initial_schema.sql and 001_custom_login_and_page_fields.sql.
-- Then set a password in Supabase SQL Editor using:
-- ALTER ROLE khidma_backend WITH LOGIN PASSWORD '<strong-unique-password>';
-- Use that same password in Vercel's DATABASE_URL secret.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'khidma_backend') THEN
    CREATE ROLE khidma_backend LOGIN;
  END IF;
END
$$;

GRANT CONNECT ON DATABASE postgres TO khidma_backend;
GRANT USAGE ON SCHEMA public TO khidma_backend;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO khidma_backend;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO khidma_backend;

CREATE POLICY khidma_backend_users_all ON public.users FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_categories_all ON public.categories FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_providers_all ON public.providers FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_customers_all ON public.customers FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_services_all ON public.services FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_availability_all ON public.provider_availability FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_bookings_all ON public.bookings FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_reviews_all ON public.reviews FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_login_accounts_all ON public.login_accounts FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
CREATE POLICY khidma_backend_contact_messages_all ON public.contact_messages FOR ALL TO khidma_backend USING (true) WITH CHECK (true);
