-- T-Bar-Rudern ist im Gym eine Maschine (nicht freie T-Bar/Landmine).
-- Kann mehrfach ausgeführt werden.
update public.exercises
   set equipment = 'Maschine'
 where id = 't-bar-rudern'
   and user_id is null;

notify pgrst, 'reload schema';
