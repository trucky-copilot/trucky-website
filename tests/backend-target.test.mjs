// Dirección del servidor de la app (Base44 por defecto; Azure con TRUCKY_BACKEND_URL) y etiqueta de Stripe.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { backendFunctionUrl, backendTag, BASE44_API } from '../lib/server/backend.mjs';

test('sin variable la web sigue hablando con Base44', () => {
 assert.equal(backendFunctionUrl('syncBillingSubscription', {}), `${BASE44_API}/functions/syncBillingSubscription`);
 assert.deepEqual(backendTag({}), {});
});

test('con TRUCKY_BACKEND_URL habla con Azure y marca la suscripción', () => {
 const env = { TRUCKY_BACKEND_URL: 'https://trucky-frontend.example.io/api/', TRUCKY_BACKEND_TAG: 'azure' };
 assert.equal(backendFunctionUrl('resolveUserOrganizations', env), 'https://trucky-frontend.example.io/api/functions/resolveUserOrganizations');
 assert.deepEqual(backendTag(env), { backend: 'azure' });
});

test('rechaza direcciones o nombres raros', () => {
 assert.throws(() => backendFunctionUrl('x', { TRUCKY_BACKEND_URL: 'http://inseguro.com' }));
 assert.throws(() => backendFunctionUrl('../x', {}));
 assert.deepEqual(backendTag({ TRUCKY_BACKEND_TAG: 'no valido!' }), {});
});

test('ninguna parte del servidor tiene la dirección de Base44 escrita fija', () => {
 for (const p of ['lib/server/base44.ts', 'lib/server/live-checkout-pilot.mjs', 'lib/server/live-price-preflight.mjs',
  'lib/server/legacy-owner-approval.mjs', 'app/api/billing/existing-enrollment/route.ts', 'app/api/stripe/webhook/route.ts']) {
  assert.ok(!readFileSync(p, 'utf8').includes('base44.app/api/functions'), p);
 }
 const checkout = readFileSync('app/api/checkout/route.ts', 'utf8');
 assert.equal(checkout.split('...backendTag()').length - 1, 2);
});
