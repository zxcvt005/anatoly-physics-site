/**
 * Verifies clipboard helper behaviour and that the student payment URL
 * used by the cabinet remains unchanged.
 *
 * Run: npx tsx scripts/verify-payment-link-copy.ts
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { copyTextToClipboard } from '../src/lib/clipboard';

const EXPECTED_PAYMENT_URL =
  'https://tochkaplace.com/ia/36fd4eea-e4d2-41a3-8e7c-ebc749c5a87e';

async function main() {
  const cabinetSource = readFileSync(
    path.join(process.cwd(), 'src/components/tutor/StudentCabinet.tsx'),
    'utf8',
  );

  assert.match(
    cabinetSource,
    new RegExp(
      `STUDENT_PAYMENT_LINK_URL\\s*=\\s*\\n?\\s*'${EXPECTED_PAYMENT_URL.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&',
      )}'`,
    ),
    'payment URL constant must stay unchanged',
  );
  assert.match(
    cabinetSource,
    /StudentPaymentLinkBlock/,
    'cabinet must render the payment link block with copy UI',
  );

  const blockSource = readFileSync(
    path.join(process.cwd(), 'src/components/tutor/StudentPaymentLinkBlock.tsx'),
    'utf8',
  );
  assert.match(blockSource, /Ссылка скопирована/);
  assert.match(blockSource, /Яндекс Браузер/);
  assert.match(blockSource, /Не удалось скопировать ссылку автоматически/);
  assert.match(blockSource, /paymentUrl/);

  // In Node there is no clipboard — must report failure, never a false success.
  const ok = await copyTextToClipboard(EXPECTED_PAYMENT_URL);
  assert.equal(ok, false);

  console.log('verify-payment-link-copy passed');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
