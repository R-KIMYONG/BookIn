-- 디깅 하루 사용 횟수 (남용 방지)
-- - actor_key: 회원 'user:<uuid>', 비회원 'device:<IP+UA+언어 해시>'
-- - 서버(service_role)만 읽고 씀 → RLS 켜고 정책 없음, 함수 실행 권한도 service_role만
-- 기록용: 원격 DB에는 SQL 에디터로 적용 (2026-11-26)

create table public.digging_usage (
  actor_key  text    not null,
  used_on    date    not null,                 -- KST 날짜
  count      integer not null default 1,
  constraint digging_usage_pkey primary key (actor_key, used_on)
);

alter table public.digging_usage enable row level security;

-- 한 문장으로 +1 하고 결과 반환 (동시 요청에도 정확하게 셈)
create or replace function public.increment_digging_usage(p_actor_key text, p_used_on date)
returns integer
language sql
as $function$
  insert into public.digging_usage (actor_key, used_on, count)
  values (p_actor_key, p_used_on, 1)
  on conflict (actor_key, used_on)
  do update set count = digging_usage.count + 1
  returning count
$function$;

-- 기본값은 누구나 실행 가능 → 남의 횟수를 소진시키지 못하게 서버만 허용
revoke execute on function public.increment_digging_usage(text, date) from public, anon, authenticated;
grant  execute on function public.increment_digging_usage(text, date) to service_role;