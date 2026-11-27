import { copyTextToClipboard } from '@/lib/clipboard';

export function buildStudentCabinetUrl(token: string): string {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/student/${token}`;
  }
  return `/student/${token}`;
}

export type CopyStudentLinkResult =
  | { ok: true }
  | { ok: false; url: string };

export async function copyStudentCabinetLink(
  token: string,
): Promise<CopyStudentLinkResult> {
  const url = buildStudentCabinetUrl(token);
  const ok = await copyTextToClipboard(url);
  return ok ? { ok: true } : { ok: false, url };
}
