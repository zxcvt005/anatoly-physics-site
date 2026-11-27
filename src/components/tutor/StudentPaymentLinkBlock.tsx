'use client';

import { useCallback, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyTextToClipboard } from '@/lib/clipboard';

interface StudentPaymentLinkBlockProps {
  paymentUrl: string;
  linkButtonClassName: string;
}

type CopyState = 'idle' | 'copied' | 'error';

export function StudentPaymentLinkBlock({
  paymentUrl,
  linkButtonClassName,
}: StudentPaymentLinkBlockProps) {
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const handleCopy = useCallback(async () => {
    const ok = await copyTextToClipboard(paymentUrl);
    setCopyState(ok ? 'copied' : 'error');
  }, [paymentUrl]);

  return (
    <div className="min-w-0 flex-1 space-y-3">
      <p className="text-sm leading-relaxed text-zinc-500">
        Если ссылка не открывается в вашем браузере, попробуйте открыть её через
        Яндекс Браузер. Для этого скопируйте ссылку и вставьте её в адресную
        строку Яндекса.
      </p>

      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-stretch">
        <a
          href={paymentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`min-w-0 flex-1 ${linkButtonClassName}`}
        >
          Ссылка на оплату
        </a>
        <button
          type="button"
          onClick={() => {
            void handleCopy();
          }}
          aria-live="polite"
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border px-4 py-4 text-sm font-semibold transition sm:min-w-[148px] ${
            copyState === 'copied'
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
              : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-[#3166F0]/50 hover:text-white'
          }`}
        >
          {copyState === 'copied' ? (
            <>
              <Check className="h-4 w-4" aria-hidden />
              Скопировано
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden />
              Скопировать
            </>
          )}
        </button>
      </div>

      {copyState === 'copied' && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3"
        >
          <p className="text-sm font-semibold text-emerald-300">
            Ссылка скопирована
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/80">
            Теперь откройте Яндекс Браузер, вставьте ссылку в адресную строку и
            завершите оплату. После оплаты вернитесь на эту страницу и отправьте
            заявку на подтверждение оплаты.
          </p>
        </div>
      )}

      {copyState === 'error' && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3"
        >
          <p className="text-sm font-semibold text-amber-200">
            Не удалось скопировать ссылку автоматически
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-amber-100/80">
            Скопируйте её вручную:
          </p>
          <p className="mt-2 break-all rounded-xl border border-amber-500/20 bg-zinc-950/60 px-3 py-2 text-xs leading-relaxed text-amber-50/90 select-all">
            {paymentUrl}
          </p>
        </div>
      )}
    </div>
  );
}
