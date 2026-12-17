"use client";
import { useEffect, useRef, useState } from 'react';
import { signIn } from 'next-auth/react';
import { normalizeReferral, REFERRAL_STORAGE_KEY } from '@/lib/referral.mjs';
const RELOGIN_KEY='trucky.checkout.relogin';
export function PlanCheckoutButton({plan,lang,label,className}:{plan:string;lang:string;label:string;className:string}) {
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[login,setLogin]=useState(false);
 const [choices,setChoices]=useState<Array<{id:string;name:string}>>([]);
 const es=lang==='es';
 const inFlight=useRef(false), resumed=useRef(false);
 useEffect(()=>{const back=(event:PageTransitionEvent)=>{if(event.persisted){inFlight.current=false;setBusy(false);}};window.addEventListener('pageshow',back);return()=>window.removeEventListener('pageshow',back);},[]);
 // PM-03: guarda el código del enlace de invitación (?invita=) para enviarlo al pagar,
 // también después de iniciar sesión con Google.
 useEffect(()=>{try{const code=normalizeReferral(new URL(window.location.href).searchParams.get('invita'));if(code)localStorage.setItem(REFERRAL_STORAGE_KEY,code);}catch{}},[]);
 useEffect(()=>{
  if(resumed.current)return;
  const url=new URL(window.location.href);
  if(url.searchParams.get('checkout_plan')!==plan)return;
  resumed.current=true;url.searchParams.delete('checkout_plan');
  window.history.replaceState(window.history.state,'',url.pathname+url.search+url.hash);
  try{if(sessionStorage.getItem('trucky.checkout.intent')!==plan)return;sessionStorage.removeItem('trucky.checkout.intent');}catch{return;}
  void start();
 },[plan]);
 function loginAndContinue(){
  try{sessionStorage.setItem('trucky.checkout.intent',plan);}catch{}
  // select_account: deja elegir otra cuenta de Google (la de la empresa).
  void signIn('google',{callbackUrl:`/?lang=${lang}&checkout_plan=${plan}#pricing`},{prompt:'select_account'});
 }
 async function start(id?:string){
  // Synchronous guard covers two clicks before React has rendered disabled.
  if(inFlight.current)return;inFlight.current=true;setBusy(true);setError('');
  let navigating=false;
  try{
   let invita:string|null=null;try{invita=normalizeReferral(localStorage.getItem(REFERRAL_STORAGE_KEY));}catch{}
   const r=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...(invita?{invita}:{}),...(id?{organization_id:id}:{}),plan})});
   const data=await r.json();
   if(r.status===401){setLogin(true);return;}
   // FORBIDDEN = la cuenta de Google no tiene empresa en Trucky o la página se abrió desde otra
   // dirección. Se vuelve a iniciar sesión con Google una vez y se sigue al pago; si se repite,
   // se muestra el mensaje (así no queda en un ciclo).
   if(r.status===403&&data.error==='FORBIDDEN'){
    let repetido=false;try{repetido=sessionStorage.getItem(RELOGIN_KEY)===plan;sessionStorage.removeItem(RELOGIN_KEY);}catch{}
    if(!repetido){try{sessionStorage.setItem(RELOGIN_KEY,plan);}catch{}navigating=true;loginAndContinue();return;}
   }
   if(data.error==='ORGANIZATION_SELECTION_REQUIRED'&&Array.isArray(data.organizations)){setChoices(data.organizations);return;}
   if(!r.ok)throw Error(data.error||'CHECKOUT_UNAVAILABLE');
   const url=new URL(data.url);if(url.protocol!=='https:'||url.hostname!=='checkout.stripe.com')throw Error('INVALID_CHECKOUT');
   // Navigate from the landing page so browser Back returns to it.
   try{sessionStorage.removeItem(RELOGIN_KEY);}catch{}
   window.location.assign(url.href);navigating=true;
  }catch(e){setError(e instanceof Error?e.message:'CHECKOUT_UNAVAILABLE');}
  finally{if(!navigating){inFlight.current=false;setBusy(false);}}
 }
 return <><span className="sr-only" role="status">{busy?(es?'Abriendo el pago. No necesitas pulsar otra vez.':'Opening checkout. You do not need to click again.'):''}</span><button className={`${className} plan-checkout-button`} disabled={busy} aria-busy={busy} onClick={()=>void start()}>{label}{busy&&<span className="plan-checkout-progress" aria-hidden="true"/>}</button>
 {error&&<p role="alert">{error==='FORBIDDEN'?<>{es?'Esta cuenta de Google no tiene una empresa en Trucky. Inicia sesión con la cuenta de tu empresa o ':'This Google account has no Trucky company. Sign in with your company account or '}<a href={`/demo?lang=${lang}`}>{es?'solicita una demo':'request a demo'}</a>.</>:error==='ALREADY_SUBSCRIBED'?(es?'Ya tienes una suscripción activa':'You already have an active subscription'):error.startsWith('ACADEMY_')||error==='INVALID_ACADEMY_CODE'?<>{es?'No se pudo aplicar Academia. Verifica el código; si ya lo usaste o hay un intento pendiente, no repitas la compra.':'Unable to apply Academy. Check the code; if already used or pending, do not repeat the purchase.'} ({error})</>:error==='LIVE_IDENTITY_LINK_REQUIRED'?<>{es?'Antes de pagar, confirma tu cuenta en Trucky. Después regresa y selecciona el plan.':'Before paying, confirm your account in Trucky. Then return and select your plan.'} <a href="/billing-link">{es?'Vincular mi cuenta':'Link my account'}</a></>:<>{error==='BILLING_ACCOUNT_REVIEW_REQUIRED'?(es?'Tu empresa existente necesita confirmar la titularidad antes de pagar.':'Your existing company needs ownership verification before payment.'):<>{es?'No se pudo abrir Stripe: ':'Unable to open Stripe: '}{error}</>} <a href="/billing-link/existing">{es?'¿Ya tienes empresa en Trucky?':'Already have a Trucky company?'}</a></>}</p>}
 {(login||choices.length>0)&&<div className="modal-backdrop" onClick={e=>{if(e.target===e.currentTarget){setLogin(false);setChoices([]);}}}><section className="demo-card" role="dialog" aria-modal="true" aria-label={es?'Continuar al pago':'Continue to checkout'}>
 {login?<><h2>{es?'Inicia sesión':'Sign in'}</h2><button className="btn google-login-btn" onClick={loginAndContinue}>{es?'Continuar con Google':'Continue with Google'}</button><p>{es?'Continuaremos al pago después de iniciar sesión.':'We will continue to checkout after sign-in.'}</p></>:<><h2>{es?'Elige tu cuenta':'Choose your account'}</h2>{choices.map(org=><button key={org.id} className="btn btn-ghost" disabled={busy} onClick={()=>void start(org.id)}>{org.name}</button>)}</>}
 <button className="btn btn-ghost" onClick={()=>{setLogin(false);setChoices([]);}}>{es?'Cerrar':'Close'}</button>
 </section></div>}</>;
}
