/// <reference types="vite-plugin-pwa/react" />
import { useState, useEffect } from 'react';
import { Download, CheckCircle2 } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';

type InstallPrompt = Event & { prompt(): Promise<void>; userChoice:Promise<{outcome:string}> };
let pending:InstallPrompt|null=null;
const signal='exponencial-install-state';
const notify=()=>window.dispatchEvent(new Event(signal));

window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  pending=event as InstallPrompt;
  notify();
});
window.addEventListener('appinstalled',()=>{pending=null;notify()});

export function Install(){
  const installed=()=>window.matchMedia('(display-mode: standalone)').matches ||
    Boolean((navigator as Navigator & {standalone?:boolean}).standalone);
  const [available,setAvailable]=useState(!!pending);
  const [standalone,setStandalone]=useState(installed);
  const [ready,setReady]=useState(false);
  const [help,setHelp]=useState(false);
  useEffect(()=>{
    let live=true;
    const refresh=()=>{setAvailable(!!pending);setStandalone(installed())};
    const done=()=>{setStandalone(true);setHelp(false)};
    window.addEventListener(signal,refresh);
    window.addEventListener('appinstalled',done);
    if('serviceWorker' in navigator)navigator.serviceWorker.ready.then(reg=>{
      if(live&&reg.scope===new URL('./',location.href).href)setReady(true);
    }).catch(()=>{});
    return ()=>{live=false;window.removeEventListener(signal,refresh);window.removeEventListener('appinstalled',done)};
  },[]);
  async function install(){
    if(!pending){setHelp(!help);return}
    const active=pending;pending=null;setAvailable(false);
    try{
      await active.prompt();
      if((await active.userChoice).outcome==='accepted')setStandalone(true);
    }catch{setHelp(true)}
  }
  return <section aria-label="Aplicativo" className="mt-4 border-t border-black pt-3 text-sm">
    {!standalone&&<button type="button" className="inline-flex items-center gap-2 font-bold underline underline-offset-4 py-2" onClick={install}>
      <Download size={17}/>{available?'Instalar Exponencial':'Como instalar no celular'}
    </button>}
    {help&&!standalone&&<div className="max-w-lg leading-relaxed py-2">
      <p><b>Android</b> · No Chrome, abra o menu ⋮ e procure “Adicionar à tela inicial” ou “Instalar aplicativo”.</p>
      <p><b>iPhone e iPad</b> · No Safari, toque em Compartilhar, escolha “Adicionar à Tela de Início” e confirme.</p>
      <p>Os dados ficam neste navegador ou aplicativo. Antes de trocar de ambiente, exporte seu progresso no painel.</p>
    </div>}
    {ready&&<p className="flex items-center gap-2 mt-2 font-medium"><CheckCircle2 size={16}/> Aulas disponíveis sem conexão neste aparelho.</p>}
  </section>
}

// Não recarrega a página no meio de uma conta ou de uma anotação.
export function Updates(){
  const {needRefresh:[waiting,setWaiting],updateServiceWorker}=useRegisterSW({
    onRegisteredSW(_,registration){
      if(!registration)return;
      let last=Date.now();
      const check=()=>{
        if(document.visibilityState!=='visible'||!navigator.onLine||Date.now()-last<3600000)return;
        last=Date.now();registration.update().catch(()=>{});
      };
      document.addEventListener('visibilitychange',check);
    }
  });
  if(!waiting)return null;
  return <aside role="status" className="fixed top-2 left-1/2 -translate-x-1/2 z-[125] bg-white brutal-border w-[min(94vw,480px)] p-4 text-sm">
    <p className="font-bold">Há uma nova versão do Exponencial.</p>
    <p>Salve sua atividade antes de recarregar.</p>
    <div className="flex gap-4 mt-3">
      <button className="brutal-btn bg-brand" onClick={()=>updateServiceWorker(true)}>Atualizar</button>
      <button className="underline" onClick={()=>setWaiting(false)}>Mais tarde</button>
    </div>
  </aside>;
}
