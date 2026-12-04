-- Hanh's Log's own database, part 27: a Money category for the Spot List
-- (session 22, E150, Hanh's pick). Banks, ATMs, money exchange and gold shops
-- are non-food places, so they're spots (Roaminglog, 0021) and show on every
-- trip like the rest. The spots table only accepted accommodation / airport /
-- attraction / shopping / transport; this adds 'money'.
-- No new table and no change to who can see or change what: the spots rules
-- from 0021 cover Money spots exactly as they cover the others.
-- (Trip pins are food-only since Roaminglog, so pins' list is left as is.)

-- The old rule is the unnamed check from 0021; find it by what it checks
-- rather than trusting the name Postgres gave it, then put the wider one back.
do $$
declare
  c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    where con.conrelid = 'public.spots'::regclass
      and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%category%'
      and pg_get_constraintdef(con.oid) ilike '%transport%'
  loop
    execute format('alter table public.spots drop constraint %I', c.conname);
  end loop;
end $$;

alter table public.spots
  add constraint spots_category_check
  check (category in ('accommodation', 'airport', 'attraction', 'shopping', 'transport', 'money'));
