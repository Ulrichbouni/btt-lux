-- ==========================================
-- Migration 001 : Schéma initial BTT-LUX
-- ==========================================

-- Extensions
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------------
-- Table : produits (catalogue)
-- ------------------------------------------------------------------
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  category text,
  thickness text,
  price_ttc numeric not null default 0,
  stock_status text default 'En stock',
  image_url text,
  created_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : accessoires
-- ------------------------------------------------------------------
create table if not exists accessories (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  price_ttc numeric not null default 0,
  stock_status text default 'En stock',
  created_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : devis
-- ------------------------------------------------------------------
create table if not exists quotes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  city text,
  address text,
  floor integer,
  surface numeric,
  panel_count integer,
  unit_price numeric,
  estimated_cost numeric,
  discount_pct numeric default 0,
  transport_fees numeric default 0,
  other_fees numeric default 0,
  total_final numeric,
  status text default 'envoye',
  created_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : paiements (MeSomb)
-- ------------------------------------------------------------------
create table if not exists payments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  quote_id uuid references quotes(id),
  method text,
  amount numeric not null,
  reference text unique,
  transaction_id text,
  status text default 'en_attente',
  payment_data jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : missions techniciens
-- ------------------------------------------------------------------
create table if not exists missions (
  id uuid default gen_random_uuid() primary key,
  quote_id uuid references quotes(id),
  technician_id uuid references auth.users(id),
  status text default 'assigne',
  visit_date timestamp with time zone,
  notes text,
  created_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : mesures terrain
-- ------------------------------------------------------------------
create table if not exists site_visits (
  id uuid default gen_random_uuid() primary key,
  mission_id uuid references missions(id),
  technician_id uuid references auth.users(id),
  wall_length numeric,
  ceiling_height numeric,
  opening_surface numeric,
  perimeter numeric,
  real_surface numeric,
  real_panel_count integer,
  photo_urls text[],
  sketch_url text,
  validated_by_admin boolean default false,
  created_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : chantiers / sites
-- ------------------------------------------------------------------
create table if not exists sites (
  id uuid default gen_random_uuid() primary key,
  quote_id uuid references quotes(id),
  step text default 'Devis recu',
  assigned_tech text,
  history jsonb default '[]',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : notifications
-- ------------------------------------------------------------------
create table if not exists notifications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  body text not null,
  read boolean default false,
  type text default 'info',
  created_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : professionnels (annuaire)
-- ------------------------------------------------------------------
create table if not exists professionals (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text not null,
  city text not null,
  phone text not null,
  email text,
  certification_level text,
  rating numeric default 0,
  site_count integer default 0,
  available boolean default true,
  created_at timestamp with time zone default now()
);

-- ------------------------------------------------------------------
-- Table : codes OTP
-- ------------------------------------------------------------------
create table if not exists otp_codes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  code_hash text not null,
  attempts integer default 0,
  expires_at timestamp with time zone not null,
  created_at timestamp with time zone default now()
);

-- ==========================================
-- ACTIVER LA SÉCURITÉ RLS
-- ==========================================
alter table products enable row level security;
alter table accessories enable row level security;
alter table quotes enable row level security;
alter table payments enable row level security;
alter table missions enable row level security;
alter table site_visits enable row level security;
alter table sites enable row level security;
alter table notifications enable row level security;
alter table professionals enable row level security;
alter table otp_codes enable row level security;

-- ==========================================
-- POLITIQUES RLS (idempotentes)
-- ==========================================

-- Supprimer et recréer pour éviter l'erreur "already exists"
drop policy if exists "Public read products" on products;
create policy "Public read products" on products for select using ( true );

drop policy if exists "Public read accessories" on accessories;
create policy "Public read accessories" on accessories for select using ( true );

drop policy if exists "Public read professionals" on professionals;
create policy "Public read professionals" on professionals for select using ( true );

drop policy if exists "Users own quotes" on quotes;
create policy "Users own quotes" on quotes for all using ( auth.uid() = user_id );

drop policy if exists "Users own payments" on payments;
create policy "Users own payments" on payments for all using ( auth.uid() = user_id );

drop policy if exists "Users own notifications" on notifications;
create policy "Users own notifications" on notifications for all using ( auth.uid() = user_id );

drop policy if exists "Users own otp_codes" on otp_codes;
create policy "Users own otp_codes" on otp_codes for all using ( auth.uid() = user_id );

drop policy if exists "Technicians own missions" on missions;
create policy "Technicians own missions" on missions for all using ( auth.uid() = technician_id );

drop policy if exists "Technicians own site_visits" on site_visits;
create policy "Technicians own site_visits" on site_visits for all using ( auth.uid() = technician_id );

-- ==========================================
-- DONNÉES DE DÉMO
-- ==========================================
insert into products (name, category, thickness, price_ttc, stock_status) values
  ('Panneau isolant 40mm', 'Panneaux', '40mm', 25.00, 'En stock'),
  ('Panneau isolant 60mm', 'Panneaux', '60mm', 32.00, 'En stock'),
  ('Panneau isolant 80mm', 'Panneaux', '80mm', 40.00, 'En stock'),
  ('Panneau isolant 100mm', 'Panneaux', '100mm', 48.00, 'En stock'),
  ('Panneau isolant 120mm', 'Panneaux', '120mm', 56.00, 'En stock')
on conflict do nothing;

insert into accessories (name, price_ttc, stock_status) values
  ('Fixation métallique', 2.50, 'En stock'),
  ('Bande étanchéité', 8.00, 'En stock'),
  ('Profil d angle', 12.00, 'En stock')
on conflict do nothing;

insert into professionals (name, role, city, phone, certification_level, available) values
  ('Jean Dupont', 'Technicien', 'Douala', '+237 6xx xxx xxx', 'Certifié RGE', true),
  ('Marie Keita', 'Technicien', 'Yaoundé', '+237 6xx xxx xxx', 'Certifié RGE', true)
on conflict do nothing;