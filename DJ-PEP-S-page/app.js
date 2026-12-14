(function a2hs(root){
  const b=root.querySelector('.home'),p=root.querySelector('.help');let ev;
  const sh=root.querySelector('.share'),m=root.querySelector('.sent');
  const re=root.querySelector('.reload');if(re)re.onclick=()=>location.replace(location.pathname+'?v='+Date.now());
  sh.onclick=async()=>{
    const link=location.href.split('#')[0],say=t=>{m.textContent=t;m.hidden=false};
    if(navigator.share){try{await navigator.share({title:document.title,url:link});return}catch(e){if(e.name==='AbortError')return}}
    try{await navigator.clipboard.writeText(link);say('Lien copié : collez-le dans un message.')}catch{say('Copiez ce lien : '+link)}
  };
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){b.hidden=true;return}
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
  b.onclick=()=>{
    if(ev){ev.prompt();ev=null;return}
    const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
    p.textContent=ios?'Sur iPhone : touchez le bouton Partager (dans Safari, parfois sous « … »), puis « Sur l’écran d’accueil ».':'Ouvrez le menu ⋮ du navigateur, puis « Ajouter à l’écran d’accueil ».';
    p.hidden=false;
  };
})(document)