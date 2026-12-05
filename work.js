import {profile, additionalProjects} from './dist/content.js';

const order = [
  ['signalist','Signalist','Market data'],
  ['cloudnotes','CloudNotes','Cloud infrastructure'],
  ['sportz','Sportz WebSocket','Real-time services'],
  ['pdf-qa','PDF Question Answering','Document retrieval'],
  ['local-ai','Jebickson AI','Local language models'],
  ['portfolio','Developer Portfolio','Web development'],
  ['portfolio-two','Portfolio II','Web development'],
  ['pixel-portfolio','Jebpixel Portfolio','Web development']
];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const serial=i=>String(i+1).padStart(2,'0');
function preview(p,title){
  if(p.image)return `<img src="${esc(p.image)}" alt="${esc(title)} interface" loading="lazy" decoding="async">`;
  if(p.id==='sportz')return '<div class="cw-socket" aria-hidden="true"><b>WebSocket</b><div><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>Match commentary</span></div>';
  return '<div class="cw-paper" aria-hidden="true"><span>PDF</span><strong>“ ”</strong></div>';
}
function row(p,name,field,i){
  const links = [[p.live,'Live project'],[p.code,'Source code']].filter(([url])=>url);
  return `<article class="cw-row" id="work-${p.id}" aria-labelledby="title-${p.id}">
    <div class="cw-intro"><div class="cw-meta"><span>${serial(i)}</span> ${field}</div>
      <h3 id="title-${p.id}">${name}</h3><div class="cw-preview">${preview(p,name)}</div></div>
    <div class="cw-info"><p>${esc(p.description)}</p>
      <ul aria-label="Technologies">${p.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
      <details><summary>Project details</summary><p>${esc(p.detail)}</p></details>
      ${links.length?`<div class="cw-actions">${links.map(([url,label])=>`<a class="cw-action" href="${esc(url)}">${label}</a>`).join('')}</div>`:''}
    </div></article>`;
}
export function workMarkup(){
  const records = new Map([...profile.projects,...additionalProjects].map(p=>[p.id,p]));
  const nav=order.map(([id,name],i)=>`<a href="#work-${id}" aria-label="Project ${serial(i)}, ${name}" title="${name}">${serial(i)}</a>`).join('');
  return `<section id="work" class="chain-work" aria-labelledby="cw-heading">
    <div class="cw-header"><h2 id="cw-heading">Selected projects</h2>
    <nav class="cw-index" aria-label="Project index">${nav}</nav></div>
    ${order.map(([id,name,field],i)=>row(records.get(id),name,field,i)).join('')}
  </section>`;
}
