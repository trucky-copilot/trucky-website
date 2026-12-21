import test from 'node:test';
import assert from 'node:assert/strict';
import {APP_URL} from '../lib/app-url.mjs';

test('el botón Trucky App, el regreso de Stripe y los correos van a la app en Azure', () => {
  assert.equal(APP_URL, 'https://trucky-frontend.calmsea-50359141.eastus.azurecontainerapps.io/');
});
