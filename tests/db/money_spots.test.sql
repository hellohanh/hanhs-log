-- Migration 0027 (session 22, E150): a Money category for spots (banks, ATMs,
-- money exchange, gold shops). Same rules as every other spot (0021).
-- Cast: A owns the Savorlog circle and a HCMC trip; B is a stranger (no circle,
-- no trip); C joined A's trip by link (anonymous, not in the circle).

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-00000000000a', 'owner@test.local', false),
  ('00000000-0000-0000-0000-00000000000b', 'stranger@test.local', false),
  ('00000000-0000-0000-0000-00000000000c', null, true);

-- ===== A: owner adds a Money spot =====
select test.act_as('00000000-0000-0000-0000-00000000000a');
select claim_savorlog();
insert into trips (id, name, country, city_primary, invite_token)
values ('66666666-6666-6666-6666-666666666666', 'Saigon', 'Vietnam', 'Hồ Chí Minh City', '88888888-8888-8888-8888-888888888888');
insert into spots (id, google_place_id, name, lat, lng, category, subcategory)
values ('57000000-0000-0000-0000-000000000001', 'g-ha-tam', 'Hà Tâm Gold Shop', 10.771, 106.699, 'money', 'gold-shop');
select test.ok(test.visible($$select * from spots where category = 'money'$$) = 1, 'a Money spot can be saved');
select test.refused($$insert into spots (name, lat, lng, category) values ('Made up', 10.77, 106.69, 'casino')$$,
  'an unknown category is still refused');
select test.refused($$insert into spots (name, lat, lng, category) values ('Phở stall', 10.77, 106.69, 'food')$$,
  'food still isn''t a spot');

-- ===== B: a stranger =====
select test.act_as('00000000-0000-0000-0000-00000000000b');
select test.ok(test.visible('select * from spots') = 0, 'a stranger sees no Money spots');
select test.refused($$insert into spots (name, lat, lng, category, subcategory) values ('Sneaky ATM', 10.78, 106.69, 'money', 'atm')$$,
  'a stranger can''t add a Money spot');

-- ===== C: a co-traveler on A's trip =====
select test.act_as('00000000-0000-0000-0000-00000000000c', true);
select join_trip_via_invite('88888888-8888-8888-8888-888888888888');
select test.ok(test.visible($$select * from spots where category = 'money'$$) = 1, 'a co-traveler sees the Money spot');
insert into spots (id, google_place_id, name, lat, lng, category, subcategory)
values ('57000000-0000-0000-0000-000000000002', 'g-vcb', 'Vietcombank ATM', 10.776, 106.701, 'money', 'atm');
select test.ok(test.visible($$select * from spots where category = 'money'$$) = 2, 'a co-traveler adds a Money spot');
