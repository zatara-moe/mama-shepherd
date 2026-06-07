-- ============================================================================
--  MAMA SHEPHERD — DATABASE SCHEMA  (Supabase / PostgreSQL)
--  Shepherd of the Hill, Flagstaff AZ
-- ============================================================================
--
--  WHAT THIS FILE IS
--  -----------------
--  This is the blueprint for the app's database. You run it ONCE, when you
--  first set up the Supabase project, by pasting it into the Supabase SQL
--  Editor and clicking "Run". It creates the tables and — most importantly —
--  the security rules that decide who is allowed to see and change each thing.
--
--  THE ONE IDEA THAT MATTERS MOST
--  ------------------------------
--  Every table below has "Row Level Security" (RLS) turned ON. With RLS on,
--  the default answer to "can this person touch this data?" is NO. We then
--  write explicit policies that open up exactly — and only — what should be
--  open. This is the safe direction: we start locked and unlock on purpose,
--  rather than starting open and hoping we remembered to lock everything.
--
--  This matters enormously for one table in particular: help_requests.
--  That table will eventually hold records that a specific mother asked for
--  help during a vulnerable time. It is defined here but stays LOCKED and
--  EMPTY until v2, when the church has decided who will watch and answer it.
--  Even locked and empty, its security is written now so it is never an
--  afterthought bolted onto live, sensitive data.
--
--  v1 (now):  the app is READ-ONLY to the public. People browse the
--             directory and read content. No personal data is collected.
--  v2 (later): turn on help_requests writes once the church owns the duty
--             of care. Nothing in this file needs to be redesigned to do it.
--
--  BEFORE YOU RUN THIS
--  -------------------
--  Supabase's dashboard and SQL change over time. The deployment runbook
--  (separate document) tells you which steps to re-check against current
--  Supabase docs. The RLS concepts here are stable; the dashboard path to
--  reach the SQL Editor may look slightly different than described.
-- ============================================================================


-- ----------------------------------------------------------------------------
--  SECTION 1 — Reference list of allowed categories
--  Keeps directory categories consistent (no "Feeding" vs "feeding" typos).
-- ----------------------------------------------------------------------------
create table if not exists categories (
  id    text primary key,          -- e.g. 'feeding'  (lowercase, no spaces)
  label text not null,             -- e.g. 'Feeding'  (what people see)
  sort  integer not null default 0 -- controls display order
);

-- Turn the lock ON.
alter table categories enable row level security;

-- POLICY (plain English): anyone may READ the category list. It is not
-- sensitive — it's just the set of filter buttons. No one may write to it
-- through the app; the church edits categories from the Supabase dashboard.
create policy "categories are public to read"
  on categories for select
  using ( true );


-- ----------------------------------------------------------------------------
--  SECTION 2 — The local resource directory (the heart of v1)
--  These are the real Coconino County listings. Public, meant to be seen.
-- ----------------------------------------------------------------------------
create table if not exists resources (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    text not null references categories(id),
  badge       text not null default 'free'
                check (badge in ('free','slide','ins')),  -- only these 3
  description text not null default '',
  address     text not null default '',
  phone       text not null default '',   -- digits only, may be empty
  note        text not null default '',
  is_published boolean not null default true, -- hide a listing without deleting
  verified_at  date,                          -- when a human last checked it
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table resources enable row level security;

-- POLICY: anyone may READ a listing, but only if it's marked published.
-- An unpublished/under-review listing stays invisible to the public.
create policy "published resources are public to read"
  on resources for select
  using ( is_published = true );

-- NOTE on writing: there is intentionally NO public insert/update/delete
-- policy here. With RLS on and no write policy, the public CANNOT change
-- listings at all. The church edits listings either from the Supabase
-- dashboard, or (in a later version) through an admin login covered by the
-- admin policies in Section 5. This is why the directory cannot be defaced.


-- ----------------------------------------------------------------------------
--  SECTION 3 — Editable app content (topics, scripture, church blocks)
--  Mirrors the "EDITABLE CONTENT" block from the prototype, now in the DB.
--  Public can read it; only the church can change it.
-- ----------------------------------------------------------------------------
create table if not exists content_blocks (
  id         text primary key,        -- e.g. 'topic.feeding', 'support'
  kind       text not null,           -- 'topic' | 'support' | 'verse' | 'church'
  data       jsonb not null,          -- the actual text/fields, as structured JSON
  is_published boolean not null default true,
  -- Scripture requires pastor sign-off (see style guide). This flag records
  -- that a human approved this block before it could go live.
  approved_by  text,                  -- name/role of who approved (e.g. 'Pastor')
  approved_at  timestamptz,
  updated_at   timestamptz not null default now()
);

alter table content_blocks enable row level security;

-- POLICY: anyone may READ published content. Same logic as resources.
create policy "published content is public to read"
  on content_blocks for select
  using ( is_published = true );

-- Again: no public write policy = public cannot alter content. Good.


-- ----------------------------------------------------------------------------
--  SECTION 4 — Help requests  ★ THE SENSITIVE TABLE ★  (defined now, OFF in v1)
--
--  This will hold things like "please pair me with a mentor mom" or
--  "we could use a meal train." That is private, vulnerable information.
--
--  In v1 this table exists but is fully LOCKED:
--    - RLS is on
--    - there is NO public insert policy, so the app cannot write to it yet
--    - there is NO public select policy, so it can never be read publicly
--  It will sit empty until v2 deliberately turns on the insert policy at the
--  bottom of this section (currently commented out).
-- ----------------------------------------------------------------------------
create table if not exists help_requests (
  id           uuid primary key default gen_random_uuid(),
  request_type text not null,          -- 'mentor_mom' | 'meal_train' | 'care_group'
  -- Keep the data minimum on purpose. Collect only what's needed to respond.
  contact_name text not null default '',
  contact_phone text not null default '',
  contact_email text not null default '',
  message      text not null default '',
  status       text not null default 'new'
                 check (status in ('new','acknowledged','closed')),
  created_at   timestamptz not null default now()
);

alter table help_requests enable row level security;

-- v1 STATE: no policies at all = table is completely sealed. Nothing in the
-- public app can read OR write it. This is the correct, safe default while
-- the church decides who will watch and answer these requests.

-- ---- v2 (DO NOT UNCOMMENT until the church owns the duty of care) ----------
-- When you are ready to accept requests, AND a named person/team has agreed
-- to monitor and respond, uncomment ONLY the insert policy. Note it allows
-- inserting but still NOT reading — so even after v2, requests can be
-- submitted by the public but only read by an admin (Section 5). A mother's
-- request is never publicly readable.
--
-- create policy "anyone may submit a help request"
--   on help_requests for insert
--   with check ( true );
-- ----------------------------------------------------------------------------


-- ----------------------------------------------------------------------------
--  SECTION 5 — Church admin access (the "logged-in church team" rules)
--
--  These policies grant the church team — people who have signed in through
--  Supabase Auth — the ability to manage everything from inside the app
--  later, without ever exposing that power to the public.
--
--  Supabase marks a signed-in request with the role 'authenticated'. We use
--  that here. In v1 you may simply edit from the dashboard and not create any
--  admin logins at all; these policies cost nothing while unused and make the
--  upgrade to in-app editing purely additive.
-- ----------------------------------------------------------------------------

-- Church team may read AND write every resource (including unpublished ones).
create policy "church team manages resources"
  on resources for all
  to authenticated
  using ( true )
  with check ( true );

-- Church team may read AND write all content blocks.
create policy "church team manages content"
  on content_blocks for all
  to authenticated
  using ( true )
  with check ( true );

-- Church team may read and manage help requests (this is how a request gets
-- seen and answered). The public still cannot read them — only the team.
create policy "church team reads and manages help requests"
  on help_requests for all
  to authenticated
  using ( true )
  with check ( true );

-- IMPORTANT SECURITY NOTE about 'authenticated':
-- 'authenticated' means "any signed-in user." That is fine ONLY if the sole
-- people who can create accounts are the church team. In the runbook you will
-- turn OFF public sign-ups in Supabase Auth so that random visitors cannot
-- make themselves "authenticated." If you ever open public accounts (e.g. for
-- mothers to save favorites), these admin policies MUST be tightened to check
-- a specific admin flag instead of just 'authenticated'. Flag this to whoever
-- maintains the app.


-- ----------------------------------------------------------------------------
--  SECTION 6 — Keep updated_at honest (small convenience)
-- ----------------------------------------------------------------------------
create or replace function touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger resources_touch    before update on resources
  for each row execute function touch_updated_at();
create trigger content_touch      before update on content_blocks
  for each row execute function touch_updated_at();


-- ----------------------------------------------------------------------------
--  SECTION 7 — Seed the categories (safe to run, and safe to re-run)
--
--  These are the filter buttons a mother sees on the Local Help screen, listed
--  here in the order she sees them. The app added a seventh category,
--  Neurodivergence & development, which sits right after Mental health, so it
--  is added below in that same spot.
--
--  WHY THIS MATTERS: every directory listing names the category it belongs to,
--  and the resources table refuses any category that is not in this list. The
--  Neurodivergence & development listings point their category at the id below,
--  'neurodivergence_development'. If that row is missing, those listings simply
--  cannot be saved. (When you load the listings, use the id on the left, e.g.
--  'neurodivergence_development', not the label 'Neurodivergence & development'.)
--
--  ONE SMALL CHANGE: this used to say "do nothing" if a category already
--  existed. It now says "do update", so re-running this file refreshes the
--  labels and the display order to match exactly what is written here. That
--  keeps this seed the single source of truth for the order. It only ever
--  touches the public, non-sensitive category list. It never touches a
--  mother's data.
-- ----------------------------------------------------------------------------
insert into categories (id, label, sort) values
  ('feeding',                     'Feeding',                       1),
  ('mental_health',               'Mental health',                 2),
  ('neurodivergence_development', 'Neurodivergence & development',  3),
  ('birth_prenatal',              'Birth & prenatal',              4),
  ('doctors',                     'Doctors',                       5),
  ('food_money',                  'Food & money',                  6),
  ('groups_classes',              'Groups & classes',              7)
on conflict (id) do update
  set label = excluded.label,
      sort  = excluded.sort;

-- ============================================================================
--  END OF SCHEMA
--
--  After running this, your database is live and SAFE in its v1 posture:
--    • directory + content: readable by the public, writable by no one
--      except the church (dashboard now, admin login later)
--    • help_requests: sealed shut, empty, waiting for a deliberate v2
--
--  The directory listings themselves are loaded by a separate seed file so
--  this security file stays clean and rerunnable. See the runbook for order.
-- ============================================================================
