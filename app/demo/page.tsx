"use client";
import {demoCodeError} from '@/lib/demo-code-message.mjs';
import {invalidDemoFields} from '@/lib/demo-details.mjs';
import {useFlowLanguage} from '@/lib/useFlowLanguage';
import {useEffect,useRef,useState} from 'react';
import {getSession,signIn} from 'next-auth/react';
export default function DemoForm(){
 const t=useFlowLanguage();
 useEffect(()=>{const theme=localStorage.getItem('trucky_theme');if(theme==='light'||theme==='dark')document.documentElement.setAttribute('data-theme',theme);},[]);
 const [sent,setSent]=useState(false);
 const successRef=useRef<HTMLDivElement>(null);
 // Después de confirmar el envío, vuelve solo a la página principal (allí se muestra el aviso).
 useEffect(()=>{if(!sent)return;successRef.current?.focus();
  const id=setTimeout(()=>window.location.assign(`/?lang=${document.documentElement.lang==='en'?'en':'es'}&demo=sent`),4000);
  return()=>clearTimeout(id);},[sent]);
 const [name,setName]=useState(''),[phone,setPhone]=useState(''),[email,setEmail]=useState(''),[sessionEmail,setSessionEmail]=useState('');
 const [fields,setFields]=useState<string[]>([]),[dispatcherCode]=useState('');
 const [busy,setBusy]=useState(true),[result,setResult]=useState('');
 useEffect(()=>{getSession().then(session=>{if(!session?.user?.email){void signIn('google',{callbackUrl:window.location.pathname+window.location.search});return;}setSessionEmail(session.user.email);setBusy(false);}).catch(()=>{setResult(new URLSearchParams(window.location.search).get('lang')==='en'?'Unable to verify your session. Refresh the page.':'No se pudo verificar la sesión. Actualiza la página.');});},[]);
 const message=t('Datos incorrectos','Incorrect details');
 function invalid(errors:string[]){setFields(errors);setResult(message);setBusy(false);document.getElementById(`demo-${errors[0]}`)?.focus();}
 function clear(field:string){setFields(previous=>previous.filter(value=>value!==field));setResult('');}
 const marker=(field:string)=>fields.includes(field)?<span aria-hidden="true" className="dm-err"> *</span>:null;
 const detail=(field:string,text:string)=>fields.includes(field)?<span id={`demo-${field}-error`} role="alert" className="dm-err dm-err-text">{text}</span>:null;
 async function submit(e:React.FormEvent){
  e.preventDefault();if(busy||sent)return;
  const errors=invalidDemoFields({name,phone,email},sessionEmail);if(errors.length){invalid(errors);return;}
  setFields([]);setBusy(true);setResult('');
  try{
   const r=await fetch('/api/demo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,phone,email,dispatcher_code:dispatcherCode.trim(),lang:document.documentElement.lang==='en'?'en':'es'})});const b=await r.json();
   if(r.ok&&b.code==='EMAIL_ACCEPTED'){setSent(true);setResult('');setBusy(false);}
   else if(b.code==='INVALID_DETAILS'){const errors=Array.isArray(b.fields)?b.fields.filter((value:unknown)=>['name','phone','email'].includes(String(value))):[];invalid(errors);}
   else if(b.code==='INVALID_PHONE'){invalid(['phone']);}
   else if(b.code==='INVALID_DISPATCHER_CODE'){setResult(t(demoCodeError('es'),demoCodeError('en')));setBusy(false);}
   else if(b.code==='DEMO_TRIAL_EXPIRED'){setResult(t('Tu demo ya finalizó. Elige un plan para continuar usando Trucky.','Your demo has ended. Choose a plan to continue using Trucky.'));setBusy(false);}
   else if(b.code==='DEMO_ATTEMPT_LIMIT'){setResult(t('Demasiados intentos. Espera una hora antes de volver a probar.','Too many attempts. Wait an hour before trying again.'));setBusy(false);}
   else{setResult(t(`No pudimos confirmar el envío (${b.code}). No repitas de inmediato si el estado es desconocido.`,`Unable to confirm delivery (${b.code}). Do not retry immediately if the outcome is unknown.`));setBusy(false);}
  }catch{setResult(t('No se pudo confirmar el envío. No repitas de inmediato.','Unable to confirm delivery. Do not retry immediately.'));setBusy(false);}
 }
 const benefits=[t('Sin tarjeta de crédito','No credit card required'),t('El enlace te llega por correo','The link arrives by email'),t('30 días gratis','30 days free')];
 return <main className="dm"><div className="dm-wrap">
 <div className="dm-intro">
  <a className="dm-back" href="/">{t('← Inicio','← Home')}</a>
  <span className="dm-eyebrow">{t('Solicitar demo','Request a demo')}</span>
  <h1 className="dm-title">{t('Pruébalo con una carga tuya.','Try it with one of your own loads.')}</h1>
  <p className="dm-lead">{t('Completa tus datos y te enviaremos el enlace a Trucky. No necesitas tarjeta.','Enter your details and we will email you the Trucky link. No card required.')}</p>
  <ul className="dm-ben dm-ben-desk">{benefits.map(b=><li key={b}><i aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7"/></svg></i>{b}</li>)}</ul>
  <div className="dm-mini" aria-hidden="true">
   <div className="dm-mini-top"><img src="/trucky-email-logo-v3.png" alt="" /><span>{t('Ahora','Now')}</span></div>
   <div className="dm-mini-photo"><span className="dm-mini-status"><b />{t('Tu acceso está activo','Your access is active')}</span></div>
   <div className="dm-mini-body"><h4>{t('Tu demo está lista.','Your demo is ready.')}</h4><span>{t('Abrir mi demo','Open my demo')}&nbsp;&nbsp;→</span></div>
  </div>
 </div>
 <section className="dm-card">{sent?<div ref={successRef} tabIndex={-1} className="demo-sent-notice" role="status"><span aria-hidden="true" className="demo-sent-icon">✓</span><h2>{t('Tu información ya fue enviada','Your information has been sent')}</h2><p>{t('Revisa tu bandeja de entrada. Te enviamos el enlace para abrir la demo de Trucky. Si no lo encuentras, revisa también spam. En unos segundos volverás a la página principal.','Check your inbox. We sent you the link to open your Trucky demo. If you cannot find it, check your spam folder too. You will return to the home page in a few seconds.')}</p></div>:<>
 <h2 className="dm-card-title">{t('Tus datos','Your details')}</h2><p className="dm-card-sub">{t('Toma menos de un minuto.','It takes less than a minute.')}</p>
 <form noValidate onSubmit={submit}>
 <label htmlFor="demo-name"><span className="dm-label">{t('Nombre','Name')}{marker('name')}</span><input id="demo-name" required maxLength={100} autoComplete="name" value={name} aria-invalid={fields.includes('name')} aria-describedby={fields.includes('name')?'demo-name-error':undefined} onChange={e=>{setName(e.target.value);clear('name');}} />{detail('name',t('Escribe tu nombre.','Enter your name.'))}</label>
 <label htmlFor="demo-phone"><span className="dm-label">{t('Teléfono','Phone')}{marker('phone')}</span><input id="demo-phone" required type="tel" autoComplete="tel" maxLength={30} value={phone} aria-invalid={fields.includes('phone')} aria-describedby={fields.includes('phone')?'demo-phone-error':undefined} onChange={e=>{setPhone(e.target.value);clear('phone');}} />{detail('phone',t('Pon un número de teléfono correcto.','Enter a valid phone number.'))}</label>
 <label htmlFor="demo-email"><span className="dm-label">{t('Correo de tu cuenta Google','Google account email')}{marker('email')}</span><input id="demo-email" type="email" required value={email} aria-invalid={fields.includes('email')} aria-describedby={fields.includes('email')?'demo-email-error':undefined} onChange={e=>{setEmail(e.target.value);clear('email');}} placeholder={t('El mismo correo con el que iniciaste sesión','The email you used to sign in')} />{detail('email',t('Usa el mismo correo de la cuenta Google con la que iniciaste sesión.','Use the same email as the Google account you signed in with.'))}</label>
 <p className="dm-note">{t('Usaremos estos datos para atender tu solicitud de demo. El enlace no crea automáticamente una sesión en la aplicación.','We will use these details to handle your demo request. The link does not automatically sign you into the app.')}</p>
 <button className="dm-btn" disabled={busy}>{t('Enviar','Send')}</button></form></>}{!sent&&<p role="status" className="dm-result">{result}</p>}</section>
 <ul className="dm-ben dm-ben-mobile">{benefits.map(b=><li key={b}><i aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7"/></svg></i>{b}</li>)}</ul>
 </div></main>;
}
