"use client";
import { useEffect, useState } from 'react';
export function useFlowLanguage() {
 const [english,setEnglish]=useState(false);
 useEffect(()=>{
  const query=new URLSearchParams(window.location.search).get('lang');
  const saved=localStorage.getItem('trucky_lang');
  const language=query==='en'||query==='es'?query:saved==='en'||saved==='es'?saved:navigator.language?.toLowerCase().startsWith('es')?'es':'en';
  setEnglish(language==='en');document.documentElement.lang=language;
  if(query==='en'||query==='es') localStorage.setItem('trucky_lang',query);
 },[]);
 return (es:string,en:string)=>english?en:es;
}
