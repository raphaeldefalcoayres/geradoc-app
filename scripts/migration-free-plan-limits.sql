CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_plan') THEN
    CREATE TYPE user_plan AS ENUM ('free', 'pro');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  plan user_plan NOT NULL DEFAULT 'free',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

CREATE OR REPLACE FUNCTION prevent_profile_plan_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.role() = 'service_role' THEN
    RETURN NEW;
  END IF;

  IF NEW.plan IS DISTINCT FROM OLD.plan THEN
    RAISE EXCEPTION 'Plan cannot be changed by the user.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles__prevent_plan_change ON public.profiles;
CREATE TRIGGER profiles__prevent_plan_change
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION prevent_profile_plan_change();

CREATE OR REPLACE FUNCTION ensure_profile_for_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created__ensure_profile ON auth.users;
CREATE TRIGGER on_auth_user_created__ensure_profile
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION ensure_profile_for_new_user();

INSERT INTO public.profiles (id)
SELECT u.id
FROM auth.users u
LEFT JOIN public.profiles p ON p.id = u.id
WHERE p.id IS NULL;

CREATE OR REPLACE FUNCTION enforce_free_plan_document_limits()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_plan_value user_plan;
  existing_category TEXT;
  new_category TEXT;
  distinct_templates_count INT;
BEGIN
  IF auth.role() = 'service_role' THEN
    RETURN NEW;
  END IF;

  SELECT p.plan INTO user_plan_value
  FROM public.profiles p
  WHERE p.id = NEW.user_id;

  IF user_plan_value IS DISTINCT FROM 'free' THEN
    RETURN NEW;
  END IF;

  SELECT t.category
  INTO new_category
  FROM public.templates t
  WHERE t.id = NEW.template_id;

  SELECT t.category
  INTO existing_category
  FROM public.documents d
  JOIN public.templates t ON t.id = d.template_id
  WHERE d.user_id = NEW.user_id
  LIMIT 1;

  IF existing_category IS NOT NULL AND existing_category IS DISTINCT FROM new_category THEN
    RAISE EXCEPTION 'Free plan allows only one document type (template category).';
  END IF;

  SELECT COUNT(DISTINCT template_id)
  INTO distinct_templates_count
  FROM (
    SELECT d.template_id AS template_id
    FROM public.documents d
    WHERE d.user_id = NEW.user_id
    UNION
    SELECT NEW.template_id AS template_id
  ) x;

  IF distinct_templates_count > 50 THEN
    RAISE EXCEPTION 'Free plan allows up to 50 different templates.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS documents__enforce_free_plan_limits ON public.documents;
CREATE TRIGGER documents__enforce_free_plan_limits
BEFORE INSERT ON public.documents
FOR EACH ROW
EXECUTE FUNCTION enforce_free_plan_document_limits();
