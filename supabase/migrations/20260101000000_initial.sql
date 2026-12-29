create extension if not exists pgcrypto;
create type public.staff_role as enum ('psychologist','assistant');
create type public.request_status as enum ('new','contacted','scheduled','completed','cancelled');
create type public.payment_status as enum ('unpaid','paid','refunded');
create type public.consent_type as enum ('data_processing','intake_use','privacy_policy','terms','cancellation_policy');
create table public.staff_profiles(id uuid primary key references auth.users(id),role staff_role not null default 'assistant',display_name text not null default 'Informasi akan diperbarui',is_active boolean not null default false,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.staff_permissions(staff_id uuid references public.staff_profiles(id),permission text not null,granted_by uuid references public.staff_profiles(id),created_at timestamptz not null default now(),primary key(staff_id,permission));
create table public.services(id uuid primary key default gen_random_uuid(),name text not null,slug text not null unique,short_description text not null,full_description text not null,format text not null,duration_minutes int check(duration_minutes>0),price_amount bigint check(price_amount>=0),currency char(3),price_unit text not null,platform text not null,location text not null,notes text not null,is_active boolean not null default false,display_order int not null default 0,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.consultation_requests(id uuid primary key default gen_random_uuid(),registration_number text not null unique,service_id uuid references public.services(id),service_name_snapshot text not null,price_amount_snapshot bigint,price_unit_snapshot text,currency_snapshot text,preferred_format text not null,in_person_area text,general_availability text not null,schedule_notes text,full_name text not null,gender text not null,domicile text not null,age smallint not null check(age between 18 and 120),marital_status text not null,whatsapp_number text not null,request_status request_status not null default 'new',payment_status payment_status not null default 'unpaid',scheduled_at timestamptz,scheduled_format text,scheduled_location text,administrative_notes text,idempotency_key_hash text not null unique,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.consultation_intakes(request_id uuid primary key references public.consultation_requests(id) on delete restrict,presenting_problem text not null,problem_duration text not null,interference_frequency text not null,last_occurrence text not null,problem_origin text not null,coping_attempts text not null,prior_professional_help text not null,service_expectations text not null,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.request_consents(id uuid primary key default gen_random_uuid(),request_id uuid not null references public.consultation_requests(id),consent_type consent_type not null,accepted boolean not null check(accepted),document_version text not null,accepted_at timestamptz not null default now(),unique(request_id,consent_type));
create table public.audit_logs(id bigint generated always as identity primary key,actor_id uuid,action text not null,resource_type text,resource_id uuid,metadata jsonb not null default '{}',created_at timestamptz not null default now());
create index requests_created_idx on public.consultation_requests(created_at desc);create index requests_status_idx on public.consultation_requests(request_status);create index requests_payment_idx on public.consultation_requests(payment_status);
alter table public.staff_profiles enable row level security;alter table public.staff_permissions enable row level security;alter table public.services enable row level security;alter table public.consultation_requests enable row level security;alter table public.consultation_intakes enable row level security;alter table public.request_consents enable row level security;alter table public.audit_logs enable row level security;
create function public.is_psychologist() returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from staff_profiles where id=auth.uid() and role='psychologist' and is_active)$$;
create function public.has_permission(p text) returns boolean language sql stable security definer set search_path=public as $$select public.is_psychologist() or exists(select 1 from staff_profiles s join staff_permissions sp on sp.staff_id=s.id where s.id=auth.uid() and s.is_active and sp.permission=p)$$;
create policy services_public_read on public.services for select using(is_active or public.has_permission('manage_services'));
create policy staff_self_read on public.staff_profiles for select using(id=auth.uid() or public.is_psychologist());
create policy requests_staff_read on public.consultation_requests for select using(exists(select 1 from public.staff_profiles s where s.id=auth.uid() and s.is_active));
create policy intake_restricted_read on public.consultation_intakes for select using(public.has_permission('view_sensitive_intake'));
create policy consents_psychologist_read on public.request_consents for select using(public.is_psychologist());
create policy audit_psychologist_read on public.audit_logs for select using(public.is_psychologist());
create function public.submit_consultation(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  req_id uuid := gen_random_uuid();
  reg text;
  idem text;
  selected_service public.services%rowtype;
  existing_request public.consultation_requests%rowtype;
begin
  if jsonb_typeof(payload) <> 'object'
    or coalesce(payload->>'idempotencyKey', '') !~ '^[0-9a-fA-F-]{36}$'
    or coalesce(payload->>'serviceId', '') !~ '^[0-9a-fA-F-]{36}$'
    or length(trim(coalesce(payload->>'fullName', ''))) not between 1 and 150
    or length(trim(coalesce(payload->>'generalAvailability', ''))) not between 1 and 500
    or length(trim(coalesce(payload->>'presentingProblem', ''))) not between 1 and 2000
    or coalesce(payload->'consents'->>'dataProcessing', 'false') <> 'true'
    or coalesce(payload->'consents'->>'intakeUse', 'false') <> 'true'
    or coalesce(payload->'consents'->>'privacyPolicy', 'false') <> 'true'
    or coalesce(payload->'consents'->>'terms', 'false') <> 'true'
    or coalesce(payload->'consents'->>'cancellationPolicy', 'false') <> 'true'
  then
    raise exception 'invalid payload' using errcode = '22023';
  end if;

  idem := encode(digest(payload->>'idempotencyKey', 'sha256'), 'hex');

  select * into existing_request
  from public.consultation_requests
  where idempotency_key_hash = idem;

  if found then
    return jsonb_build_object(
      'registration_number', existing_request.registration_number,
      'service_name', existing_request.service_name_snapshot,
      'price_amount', existing_request.price_amount_snapshot,
      'currency', existing_request.currency_snapshot,
      'price_unit', existing_request.price_unit_snapshot
    );
  end if;

  select * into selected_service
  from public.services
  where id = (payload->>'serviceId')::uuid and is_active;

  if not found then
    raise exception 'invalid service' using errcode = '22023';
  end if;

  reg := 'REG-' || extract(year from now())::text || '-' ||
    upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 8));

  insert into public.consultation_requests (
    id, registration_number, service_id, service_name_snapshot,
    price_amount_snapshot, price_unit_snapshot, currency_snapshot,
    preferred_format, in_person_area, general_availability, schedule_notes,
    full_name, gender, domicile, age, marital_status, whatsapp_number,
    idempotency_key_hash
  ) values (
    req_id, reg, selected_service.id, selected_service.name,
    selected_service.price_amount, selected_service.price_unit,
    selected_service.currency, payload->>'preferredFormat',
    nullif(payload->>'inPersonArea', ''), payload->>'generalAvailability',
    nullif(payload->>'scheduleNotes', ''), payload->>'fullName',
    payload->>'gender', payload->>'domicile', (payload->>'age')::smallint,
    payload->>'maritalStatus', payload->>'whatsappNumber', idem
  );

  insert into public.consultation_intakes (
    request_id, presenting_problem, problem_duration, interference_frequency,
    last_occurrence, problem_origin, coping_attempts,
    prior_professional_help, service_expectations
  ) values (
    req_id, payload->>'presentingProblem', payload->>'problemDuration',
    payload->>'interferenceFrequency', payload->>'lastOccurrence',
    payload->>'problemOrigin', payload->>'copingAttempts',
    payload->>'priorProfessionalHelp', payload->>'serviceExpectations'
  );

  insert into public.request_consents (
    request_id, consent_type, accepted, document_version
  )
  select req_id, consent, true, '1.0'
  from unnest(enum_range(null::public.consent_type)) consent;

  insert into public.audit_logs(action, resource_type, resource_id)
  values ('request.created', 'consultation_request', req_id);

  return jsonb_build_object(
    'registration_number', reg,
    'service_name', selected_service.name,
    'price_amount', selected_service.price_amount,
    'currency', selected_service.currency,
    'price_unit', selected_service.price_unit
  );
exception
  when unique_violation then
    select * into existing_request
    from public.consultation_requests
    where idempotency_key_hash = idem;

    if not found then
      raise;
    end if;

    return jsonb_build_object(
      'registration_number', existing_request.registration_number,
      'service_name', existing_request.service_name_snapshot,
      'price_amount', existing_request.price_amount_snapshot,
      'currency', existing_request.currency_snapshot,
      'price_unit', existing_request.price_unit_snapshot
    );
end;
$$;
revoke all on public.consultation_requests, public.consultation_intakes,
  public.request_consents, public.audit_logs from anon;
revoke all on public.staff_profiles, public.staff_permissions from anon;
grant select on public.services to anon, authenticated;
grant select on public.staff_profiles, public.staff_permissions,
  public.consultation_requests, public.consultation_intakes,
  public.request_consents, public.audit_logs to authenticated;
revoke all on function public.submit_consultation(jsonb) from public;grant execute on function public.submit_consultation(jsonb) to anon,authenticated;
insert into public.services(id,name,slug,short_description,full_description,format,price_unit,platform,location,notes,is_active) values('00000000-0000-4000-8000-000000000001','Informasi akan diperbarui','prototype-service','Informasi akan diperbarui','Informasi akan diperbarui','Informasi akan diperbarui','Informasi akan diperbarui','Informasi akan diperbarui','Informasi akan diperbarui','Informasi akan diperbarui',true);
