"use client";
import { useEffect, useRef, useState } from "react";
import { getSession, signIn, signOut } from "next-auth/react";
import type { Session } from "next-auth";
import type { Lang } from "@/lib/i18n";
export function AccountButton({ lang, onMenuOpenChange }: { lang: Lang; onMenuOpenChange?: (open: boolean) => void }) {
  const container = useRef<HTMLSpanElement>(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => {
    const refresh = () => { getSession().then(setSession).catch(() => setSession(null)); };
    refresh(); window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);
  useEffect(() => { setImageFailed(false); setConfirmLogout(false); }, [session?.user?.image, session?.user?.email]);
  // Avisa al menú de arriba si el desplegable de cuenta está abierto (para no esconderse).
  useEffect(() => { onMenuOpenChange?.(confirmLogout); }, [confirmLogout, onMenuOpenChange]);
  useEffect(() => {
    if (!confirmLogout) return;
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !container.current?.contains(event.target)) setConfirmLogout(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setConfirmLogout(false); };
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [confirmLogout]);
  const label = session ? (lang === "es" ? "Abrir menú de cuenta" : "Open account menu") : (lang === "es" ? "Iniciar sesión con Google" : "Sign in with Google");
  const signedOut = !session?.user;
  return <span className="account-menu" ref={container}><button className={signedOut ? "nav-signin-btn" : "icon-btn"} aria-expanded={confirmLogout} aria-haspopup="menu" aria-label={label} title={label}
    onClick={() => session ? setConfirmLogout(!confirmLogout) : signIn("google", { callbackUrl: "/" })}>
    {session?.user ? (session.user.image && !imageFailed ?
      <img src={session.user.image} alt="" referrerPolicy="no-referrer" className="account-avatar" onError={() => setImageFailed(true)} /> :
      <span className="account-avatar account-avatar-fallback" aria-hidden="true">{(session.user.name || session.user.email || "T").trim().charAt(0).toUpperCase()}</span>
    ) : <>
      {/* "G" oficial de Google, con sus cuatro colores. */}
      <svg className="google-g" width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      <span className="nav-signin-text">{lang === "es" ? "Iniciar sesión" : "Sign in"}</span>
    </>}
  </button>
    {confirmLogout && <div className="account-dropdown" role="menu">
      <button role="menuitem" onClick={() => signOut({callbackUrl:"/"})}>{lang === "es" ? "Cerrar sesión" : "Sign out"}</button>
    </div>}
  </span>;
}
