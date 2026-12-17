-- Durcissement sécurité BTT-LUX (complément de la migration 001)
-- Supprime les privilèges excessifs, ajoute des contraintes CHECK
-- et remplace les politiques RLS grossières par des politiques granulaires.

revoke all privileges on table
  public.products,
  public.accessories,
  public.quotes,
  public.payments,
  public.missions,
  public.site_visits,
  public.sites,
  public.notifications,
  public.professionals,
  public.otp_codes
from public, anon, authenticated;

grant select (id, name, category, thickness, price_ttc, stock_status, created_at)
  on table public.products to anon, authenticated;
grant select (id, name, price_ttc, stock_status, created_at)
  on table public.accessories to anon, authenticated;
grant select (
  id, name, role, city, phone, email, certification_level, rating,
  site_count, available, created_at
) on table public.professionals to anon, authenticated;

create policy "Public read products"
  on public.products for select to anon, authenticated
  using (true);
create policy "Public read accessories"
  on public.accessories for select to anon, authenticated
  using (true);
create policy "Public read professionals"
  on public.professionals for select to anon, authenticated
  using (true);

alter table public.quotes alter column user_id set default auth.uid();
alter table public.quotes
  add constraint quotes_city_required
  check (city is not null and length(btrim(city)) > 0) not valid;
alter table public.quotes
  add constraint quotes_address_required
  check (address is not null and length(btrim(address)) > 0) not valid;
alter table public.quotes
  add constraint quotes_surface_positive
  check (surface is not null and surface > 0) not valid;
alter table public.quotes
  add constraint quotes_panel_count_positive
  check (panel_count is not null and panel_count > 0) not valid;

grant select on table public.quotes to authenticated;
grant insert (city, address, surface, panel_count)
  on table public.quotes to authenticated;

create policy "Users read own quotes"
  on public.quotes for select to authenticated
  using (auth.uid() = user_id);
create policy "Users create own quotes"
  on public.quotes for insert to authenticated
  with check (auth.uid() = user_id);

grant select (id, user_id, quote_id, method, amount, reference, status, created_at, updated_at)
  on table public.payments to authenticated;
create policy "Users read own payments"
  on public.payments for select to authenticated
  using (auth.uid() = user_id);

grant select (id, title, body, read, type, created_at)
  on table public.notifications to authenticated;
grant update (read) on table public.notifications to authenticated;
create policy "Users read own notifications"
  on public.notifications for select to authenticated
  using (auth.uid() = user_id);
create policy "Users mark own notifications read"
  on public.notifications for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select (id, quote_id, technician_id, status, visit_date, notes, created_at)
  on table public.missions to authenticated;
grant update (status, visit_date, notes)
  on table public.missions to authenticated;
create policy "Technicians read assigned missions"
  on public.missions for select to authenticated
  using (auth.uid() = technician_id);
create policy "Technicians update assigned missions"
  on public.missions for update to authenticated
  using (auth.uid() = technician_id)
  with check (auth.uid() = technician_id);

grant select (
  id, mission_id, technician_id, wall_length, ceiling_height,
  opening_surface, perimeter, real_surface, real_panel_count,
  photo_urls, sketch_url, validated_by_admin, created_at
) on table public.site_visits to authenticated;
grant insert (
  mission_id, technician_id, wall_length, ceiling_height,
  opening_surface, perimeter, real_surface, real_panel_count,
  photo_urls, sketch_url
) on table public.site_visits to authenticated;
grant update (
  wall_length, ceiling_height, opening_surface, perimeter,
  real_surface, real_panel_count, photo_urls, sketch_url
) on table public.site_visits to authenticated;

create policy "Technicians read own site visits"
  on public.site_visits for select to authenticated
  using (
    auth.uid() = technician_id
    and exists (
      select 1 from public.missions m
      where m.id = site_visits.mission_id
        and m.technician_id = auth.uid()
    )
  );
create policy "Technicians create own site visits"
  on public.site_visits for insert to authenticated
  with check (
    auth.uid() = technician_id
    and not validated_by_admin
    and exists (
      select 1 from public.missions m
      where m.id = site_visits.mission_id
        and m.technician_id = auth.uid()
    )
  );
create policy "Technicians update unvalidated site visits"
  on public.site_visits for update to authenticated
  using (
    auth.uid() = technician_id
    and not validated_by_admin
    and exists (
      select 1 from public.missions m
      where m.id = site_visits.mission_id
        and m.technician_id = auth.uid()
    )
  )
  with check (
    auth.uid() = technician_id
    and not validated_by_admin
    and exists (
      select 1 from public.missions m
      where m.id = site_visits.mission_id
        and m.technician_id = auth.uid()
    )
  );
