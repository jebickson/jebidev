const header=document.querySelector('.topbar');
const toggle=header.querySelector('.menu-toggle');
document.documentElement.classList.add('nav-active');
function setMenu(open){
  header.toggleAttribute('data-menu-open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?'Close':'Menu';
}
toggle.addEventListener('click',()=>setMenu(!header.hasAttribute('data-menu-open')));
header.querySelector('nav').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.hasAttribute('data-menu-open')){setMenu(false);toggle.focus()}});
document.addEventListener('pointerdown',e=>{if(!header.contains(e.target))setMenu(false)});
matchMedia('(min-width:701px)').addEventListener('change',()=>setMenu(false));
