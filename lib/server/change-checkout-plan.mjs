// Only known attached test sessions can be replaced. Unknown create outcomes
// remain blocked until reconciled; never infer failure from a missing session ID.
export async function replaceUnconfirmedPlan(stripe, coordinator, orgId, attempt, priceId, actorSub, live = false) {
  if (!attempt.sessionId) return attempt;
  const previous = await stripe.checkout.sessions.retrieve(attempt.sessionId, { expand: ['line_items'] });
  if (previous.livemode !== live || previous.client_reference_id !== orgId || previous.metadata?.reservation_id !== attempt.id) throw Error('STRIPE_SESSION_MISMATCH');
  if (previous.status === 'complete') {
    // Pago anterior completado: solo se permite otro si esa suscripción ya terminó.
    const subId = typeof previous.subscription === 'string' ? previous.subscription : previous.subscription?.id;
    const sub = subId ? await stripe.subscriptions.retrieve(subId) : null;
    if (!sub || sub.id !== subId || !['canceled', 'incomplete_expired'].includes(sub.status)) throw Error('ALREADY_SUBSCRIBED');
    if (!await coordinator.releaseFinished(orgId, attempt.id)) throw Error('RESERVATION_MISMATCH');
    return coordinator.reserve(orgId, actorSub);
  }
  const samePrice = previous.line_items?.data[0]?.price?.id === priceId;
  if (samePrice && previous.status === 'open') return attempt;
  if (previous.status === 'open') {
    const expired = await stripe.checkout.sessions.expire(previous.id);
    if (expired.status !== 'expired') throw Error('RECONCILIATION_REQUIRED');
  } else if (previous.status !== 'expired') throw Error('RECONCILIATION_REQUIRED');
  if (!await coordinator.releaseExpired(orgId, attempt.id, stripe)) throw Error('RESERVATION_MISMATCH');
  return coordinator.reserve(orgId, actorSub);
}
