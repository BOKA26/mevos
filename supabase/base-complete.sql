-- MEVOS : base complète pour un projet Supabase neuf.
-- À exécuter une seule fois dans un projet vide. Remplace les anciennes migrations.

create type public.app_role as enum ('admin', 'moderator', 'user');
create type public.demande_type as enum ('visite', 'mission');

-- 1. Comptes ---------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'user',
  created_at timestamptz default now(),
  unique (user_id, role)
);

-- 2. Messages reçus du site ------------------------------------------------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(nom) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  telephone text not null check (char_length(telephone) <= 50),
  sujet text not null check (char_length(sujet) <= 300),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now()
);
create index on public.contact_messages (created_at desc);

create table public.demandes_visite_mission (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(nom) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  telephone text not null check (char_length(telephone) <= 50),
  type_demande public.demande_type not null,
  message text check (char_length(message) <= 5000),
  created_at timestamptz not null default now()
);
create index on public.demandes_visite_mission (created_at desc);

-- 3. Textes utilisés par l'assistant ---------------------------------------
create table public.knowledge_base (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- 4. Fonctions -------------------------------------------------------------
create function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, user_id, email) values (new.id, new.id, new.email);
  insert into public.user_roles (user_id, role) values (new.id, 'user');
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5. Sécurité : qui peut lire et écrire quoi --------------------------------
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.contact_messages enable row level security;
alter table public.demandes_visite_mission enable row level security;
alter table public.knowledge_base enable row level security;

revoke all on public.profiles, public.user_roles, public.contact_messages,
  public.demandes_visite_mission, public.knowledge_base from anon, authenticated;
grant insert on public.contact_messages, public.demandes_visite_mission to anon, authenticated;
grant select, delete on public.contact_messages, public.demandes_visite_mission to authenticated;
grant select on public.profiles to authenticated;
grant select, insert, delete on public.user_roles to authenticated;
grant select on public.knowledge_base to anon;
grant select, insert, update, delete on public.knowledge_base to authenticated;
grant all on all tables in schema public to service_role;

create policy "profil : soi-même ou admin" on public.profiles for select to authenticated
  using (user_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'));

create policy "rôles : lire les siens ou admin" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'));
create policy "rôles : ajout par admin" on public.user_roles for insert to authenticated
  with check (public.has_role((select auth.uid()), 'admin'));
create policy "rôles : retrait par admin" on public.user_roles for delete to authenticated
  using (public.has_role((select auth.uid()), 'admin'));

create policy "contact : tout le monde écrit" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "contact : admin lit" on public.contact_messages for select to authenticated
  using (public.has_role((select auth.uid()), 'admin'));
create policy "contact : admin supprime" on public.contact_messages for delete to authenticated
  using (public.has_role((select auth.uid()), 'admin'));

create policy "demandes : tout le monde écrit" on public.demandes_visite_mission for insert to anon, authenticated with check (true);
create policy "demandes : admin lit" on public.demandes_visite_mission for select to authenticated
  using (public.has_role((select auth.uid()), 'admin'));
create policy "demandes : admin supprime" on public.demandes_visite_mission for delete to authenticated
  using (public.has_role((select auth.uid()), 'admin'));

create policy "textes : lecture publique" on public.knowledge_base for select to anon, authenticated using (true);
create policy "textes : gestion par admin" on public.knowledge_base for all to authenticated
  using (public.has_role((select auth.uid()), 'admin'))
  with check (public.has_role((select auth.uid()), 'admin'));

-- 6. Contenu de départ de l'assistant ---------------------------------------
insert into public.knowledge_base (content, metadata) values
('Mission Évangélique La Voie du Salut (MEVOS) est une communauté chrétienne centrée sur Jésus-Christ. Nous annonçons l''Évangile, prions pour la délivrance et la restauration, et servons notre prochain avec un amour concret. Vous êtes les bienvenus !',
 '{"title":"Présentation","tags":"presentation,mevos,signifie,nom,communaute,connaitre"}'::jsonb),
('Horaires de nos cultes : dimanche à 10h00, mercredi à 18h30, vendredi à 19h00 et samedi à 15h00.',
 '{"title":"Horaires des cultes","tags":"horaire,heure,quand,jour,programme,dimanche,mercredi,vendredi,samedi,culte"}'::jsonb),
('Nous sommes en Côte d''Ivoire. Pour l''adresse exacte et le chemin, écrivez-nous sur WhatsApp au 07 47 88 22 43.',
 '{"title":"Adresse","tags":"adresse,lieu,situe,trouve,localisation,quartier,venir,itineraire"}'::jsonb),
('Vous pouvez nous appeler au 07 47 88 22 43 ou au 01 41 63 49 93, et nous écrire sur WhatsApp au 07 47 88 22 43.',
 '{"title":"Téléphone et WhatsApp","tags":"contact,contacter,telephone,numero,appeler,joindre,whatsapp,ecrire,parler,pasteur"}'::jsonb),
('Notre adresse e-mail est mevosmission@gmail.com.',
 '{"title":"E-mail","tags":"email,mail,courriel,messagerie"}'::jsonb),
('Pour demander la prière, remplissez le formulaire de la page Services, appelez-nous ou écrivez-nous sur WhatsApp au 07 47 88 22 43. Vos demandes restent confidentielles.',
 '{"title":"Demande de prière","tags":"priere,prier,intercession,malade,maladie,probleme,souffre"}'::jsonb),
('Nous servons pour la délivrance et la restauration des vies brisées, avec discernement et compassion, centrés sur Jésus-Christ (Ésaïe 61:1-4). Pour être accompagné, contactez l''équipe pastorale au 07 47 88 22 43.',
 '{"title":"Délivrance et restauration","tags":"delivrance,restauration,liberation,oppression"}'::jsonb),
('Notre mission : le salut des âmes par l''Évangile, la délivrance et la restauration, l''action sociale, et l''intercession pour les nations.',
 '{"title":"Notre mission","tags":"mission,vision,but,objectif,salut,evangile"}'::jsonb),
('Nous faisons des visites, de l''écoute et de l''aide pratique auprès des personnes vulnérables. Vous pouvez demander une visite avec le formulaire du site.',
 '{"title":"Visites et soutien social","tags":"visite,visiter,social,aide,aider,soutien,pauvre,vulnerable"}'::jsonb),
('Nous organisons des sorties d''évangélisation et des missions locales. Pour y participer, remplissez le formulaire « Participer aux missions » du site.',
 '{"title":"Participer aux missions","tags":"participer,evangelisation,evangeliser,sortie,servir,benevole,missions"}'::jsonb),
('Nous encadrons les jeunes et accompagnons les familles, avec des rencontres adaptées pour fortifier la foi et le caractère.',
 '{"title":"Jeunesse et familles","tags":"jeune,jeunesse,enfant,famille,couple,mariage"}'::jsonb),
('Nous avons un culte dominical et des études bibliques pour grandir dans la Parole, dans la prière et dans la communion fraternelle.',
 '{"title":"Études bibliques","tags":"etude,bible,biblique,formation,parole"}'::jsonb),
('Un culte est un temps d''adoration, de prière, de partage de la Parole et de communion fraternelle. Les nouveaux sont toujours les bienvenus.',
 '{"title":"Déroulement d''un culte","tags":"deroule,deroulement,passe,nouveau,premiere"}'::jsonb),
('Pour devenir membre, participez à nos cultes et prenez contact avec l''équipe pastorale. Un accompagnement vous sera proposé, incluant le baptême d''eau si ce n''est pas encore fait.',
 '{"title":"Devenir membre","tags":"membre,adherer,adhesion,rejoindre,inscrire,inscription,bapteme,baptiser"}'::jsonb),
('Notre équipe réunit le leadership pastoral et les responsables de ministères : musique, intercession, accueil, jeunesse, action sociale et formation biblique.',
 '{"title":"Équipe et ministères","tags":"equipe,ministere,responsable,dirigeant,musique,chorale,louange"}'::jsonb),
('« Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos. » (Matthieu 11:28)',
 '{"title":"Encouragement","tags":"verset,encouragement,triste,fatigue,paix,repos,decourage"}'::jsonb);
