/* The canary's position stays on this device; dragging never changes app data. */
(() => {
  'use strict';
  const companion=document.getElementById('athenaCompanion'),toggle=document.getElementById('athenaToggle'),panel=document.getElementById('athenaPanel'),close=document.getElementById('athenaClose');
  let drag=null,moved=false;
  function bounds(x,y){return {x:Math.max(4,Math.min(innerWidth-toggle.offsetWidth-4,x)),y:Math.max(4,Math.min(innerHeight-toggle.offsetHeight-84,y))};}
  function place(x,y,save=false){const p=bounds(x,y);companion.style.left=p.x+'px';companion.style.top=p.y+'px';companion.style.right='auto';companion.style.bottom='auto';if(save)try{localStorage.setItem('nostos_owl_position',JSON.stringify(p));}catch{}positionPanel();}
  function positionPanel(){if(panel.hidden)return;panel.classList.add('floating-panel');const r=toggle.getBoundingClientRect(),w=panel.offsetWidth,h=panel.offsetHeight;panel.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';panel.style.top=Math.max(8,Math.min(innerHeight-h-8,r.top>h+18?r.top-h-10:r.bottom+10))+'px';}
  function setOpen(open,restore=false){panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar el canario':'Abrir el canario. Puedes arrastrarlo para moverlo');if(open){positionPanel();panel.querySelector('[data-nav]').focus();}else if(restore)toggle.focus();}
  try{const p=JSON.parse(localStorage.getItem('nostos_owl_position'));if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))place(p.x,p.y);}catch{}
  toggle.addEventListener('pointerdown',ev=>{if(ev.button!==0)return;const r=companion.getBoundingClientRect();drag={x:ev.clientX,y:ev.clientY,left:r.left,top:r.top};moved=false;toggle.setPointerCapture(ev.pointerId);});
  toggle.addEventListener('pointermove',ev=>{if(!drag)return;const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;if(Math.hypot(dx,dy)>7)moved=true;if(moved){setOpen(false);toggle.classList.add('dragging');place(drag.left+dx,drag.top+dy);}});
  function end(){if(!drag)return;if(moved){const r=companion.getBoundingClientRect();place(r.left,r.top,true);}drag=null;toggle.classList.remove('dragging');}
  toggle.addEventListener('pointerup',end);toggle.addEventListener('pointercancel',end);
  toggle.addEventListener('click',ev=>{if(moved){moved=false;ev.preventDefault();return;}setOpen(panel.hidden);});
  toggle.addEventListener('keydown',ev=>{if(ev.altKey&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(ev.key)){ev.preventDefault();const r=companion.getBoundingClientRect();place(r.left+(ev.key==='ArrowLeft'?-20:ev.key==='ArrowRight'?20:0),r.top+(ev.key==='ArrowUp'?-20:ev.key==='ArrowDown'?20:0),true);}});
  close.addEventListener('click',()=>setOpen(false,true));
  panel.addEventListener('click',ev=>{if(ev.target.closest('[data-action],[data-nav]'))setOpen(false);});
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!panel.hidden){ev.preventDefault();setOpen(false,true);}});
  document.addEventListener('click',ev=>{if(!companion.contains(ev.target))setOpen(false);});
  document.addEventListener('focusin',ev=>{if(!companion.contains(ev.target))setOpen(false);});
  addEventListener('resize',()=>{if(companion.style.left){const r=companion.getBoundingClientRect();place(r.left,r.top);}else positionPanel();});
})();
