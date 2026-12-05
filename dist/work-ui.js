(() => {
  const work=document.querySelector('.chain-work');
  if(!work)return;
  const links=[...work.querySelectorAll('.cw-index a')];
  const rows=[...work.querySelectorAll('.cw-row')];
  let queued=false;
  function update(){
    queued=false;
    let active=0;
    rows.forEach((row,i)=>{if(row.getBoundingClientRect().top<=innerHeight*.38)active=i});
    links.forEach((link,i)=>{
      if(i===active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function schedule(){
    if(!queued){queued=true;requestAnimationFrame(update)}
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  work.addEventListener('toggle',schedule,true);
  update();
})();
