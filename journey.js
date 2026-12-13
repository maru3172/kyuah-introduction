(() => {
  const field = document.querySelector('.stars');
  if (!field) return;
  let seed = 20261213;
  const next = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const frag = document.createDocumentFragment();
  for(let i=0;i<235;i++){
    const star=document.createElement('span'); star.className='star';
    star.style.cssText='left:'+next()*100+'%;top:'+next()*79+'%;--size:'+(0.7+next()*1.65)+'px;--opacity:'+(0.24+next()*0.58)+';--time:'+(6+next()*12)+'s;--delay:-'+next()*11+'s';
    frag.append(star);
  }
  field.append(frag);
})();
