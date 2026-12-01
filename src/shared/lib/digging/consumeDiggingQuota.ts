import 'server-only';
import type { NextRequest } from 'next/server';
import { DIGGING_DAILY_LIMIT } from '@/shared/domain/digging/constants';
import { getCurrentUser } from '@/shared/lib/auth/getCurrentUser';
import { hashIdentifier } from '@/shared/lib/crypto/hashIdentifier';
import { getClientIp } from '@/shared/lib/network/getClientIp';
import { createAdminClient } from '@/shared/lib/supabase/admin';

type QuotaResult = { ok: true } | { ok: false; isMember: boolean };

// 오늘 사용 횟수를 1 올리고, 한도를 넘었는지 알려 줌
// - 회원: user id 기준 / 비회원: IP+브라우저+언어 해시 기준 (조회수 API와 같은 방식)
// - +1 한 뒤 비교하므로 "> 한도"면 차단 (1회 허용이면 첫 요청 count=1 통과, 두 번째 2 차단)
export const consumeDiggingQuota = async (request: NextRequest): Promise<QuotaResult> => {
  const user = await getCurrentUser();
  const isMember = !!user;

  let actorKey: string;
  if (user) {
    actorKey = `user:${user.id}`;
  } else {
    const ip = getClientIp(request);
    const ua = request.headers.get('user-agent') ?? '';
    const acceptLang = request.headers.get('accept-language') ?? '';
    actorKey = `device:${hashIdentifier(`${ip}::${ua}::${acceptLang}`)}`;
  }

  const todayKST = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());

  const admin = createAdminClient();
  const { data: count, error } = await admin.rpc('increment_digging_usage', {
    p_actor_key: actorKey,
    p_used_on: todayKST,
  });
  if (error) throw error;

  const limit = isMember ? DIGGING_DAILY_LIMIT.member : DIGGING_DAILY_LIMIT.guest;
  return count > limit ? { ok: false, isMember } : { ok: true };
};
