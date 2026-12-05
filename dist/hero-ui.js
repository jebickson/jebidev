(() => {
  const visual=document.querySelector('.chain-hero__visual');
  if (!visual) return;
  const motion=matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)');
  function reset(){
    visual.style.removeProperty('--hero-turn');
    visual.style.removeProperty('--hero-tilt');
  }
  visual.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType==='touch') return;
    const box=visual.getBoundingClientRect();
    visual.style.setProperty('--hero-turn',((event.clientX-box.left)/box.width*4-2).toFixed(2)+'deg');
    visual.style.setProperty('--hero-tilt',(2-(event.clientY-box.top)/box.height*4).toFixed(2)+'deg');
  });
  visual.addEventListener('pointerleave',reset);
  motion.addEventListener('change',reset);
})();
