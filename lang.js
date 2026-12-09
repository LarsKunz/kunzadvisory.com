{
  const root=document.documentElement;
  const bDa=document.getElementById('b-da'),bEn=document.getElementById('b-en');
  function setLang(l){
    root.lang=l;
    if(bDa){bDa.setAttribute('aria-pressed',l==='da');bEn.setAttribute('aria-pressed',l==='en');}
    try{localStorage.setItem('ka-lang',l)}catch(e){}
  }
  let start='da';
  try{const s=localStorage.getItem('ka-lang');if(s==='da'||s==='en')start=s;else if(!(navigator.language||'').toLowerCase().startsWith('da'))start='en'}catch(e){}
  setLang(start);
  if(bDa){bDa.addEventListener('click',()=>setLang('da'));bEn.addEventListener('click',()=>setLang('en'));}
}
