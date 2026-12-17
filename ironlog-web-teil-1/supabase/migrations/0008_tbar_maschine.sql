-- T-Bar-Rudern Maschine (Brustauflage) als eigene Übung.
-- Das normale T-Bar-Rudern bleibt freie T-Bar. Kann mehrfach ausgeführt werden.
update public.exercises
   set equipment = 'T-Bar'
 where id = 't-bar-rudern'
   and user_id is null;

insert into public.exercises (id, user_id, name, muscle_group, equipment, image_url, is_custom, bodyweight) values
  ('t-bar-rudern-maschine', null, 'T-Bar-Rudern Maschine', 'ruecken', 'Maschine', 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lying_T-Bar_Row/1.jpg', false, false)
on conflict (id) do update set name = excluded.name, muscle_group = excluded.muscle_group, equipment = excluded.equipment, image_url = excluded.image_url, bodyweight = excluded.bodyweight;

notify pgrst, 'reload schema';
