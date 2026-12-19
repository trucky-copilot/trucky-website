// Servidor de la app al que habla la web (TRUCKY_BACKEND_URL). Sin la variable sigue siendo
// Base44, así la web en producción no cambia hasta el día del cambio definitivo a Azure.
// TRUCKY_BACKEND_TAG (p. ej. "azure") marca cada suscripción de Stripe con metadata.backend,
// para que cada servidor procese solo las suyas.
export const BASE44_API = 'https://trucky-17a283d5.base44.app/api';
export function backendFunctionUrl(name, env = process.env) {
 if (typeof name !== 'string' || !/^[A-Za-z]+$/.test(name)) throw Error('INVALID_BACKEND_FUNCTION');
 const base = String(env.TRUCKY_BACKEND_URL || BASE44_API).trim().replace(/\/+$/, '');
 if (!/^https:\/\/[^\s/]+(\/[^\s]*)?$/.test(base)) throw Error('INVALID_BACKEND_URL');
 return `${base}/functions/${name}`;
}
export function backendTag(env = process.env) {
 const tag = String(env.TRUCKY_BACKEND_TAG || '').trim();
 return /^[a-z0-9_-]{1,40}$/.test(tag) ? { backend: tag } : {};
}
