/* Νόστος — personal, local-first workspace. */
(() => {
  'use strict';
  const C = NexusCore;
  const KEY = 'nostos_v3';
  const $ = s => document.querySelector(s);
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    ship:'M3 16h18l-3 4H7ZM12 3v13M10 5 5 13h5ZM14 5v8h6ZM3 22q2-2 4 0t4 0 4 0 4 0 4 0',
    scroll:'M6 5h13v13H8M6 5a3 3 0 1 0 0 6h1V5M7 5v14a2 2 0 0 0 4 0v-1M11 18h8a2 2 0 0 1 0 4H9M10 8h6M10 11h6M10 14h4',
    lyre:'M7 3Q1 8 6 14l3 6h6l3-6Q23 8 17 3M5 6h14M7 10h10M8 6v9M12 6v12M16 6v9M9 20v2h6v-2',
    amphora:'M9 2h6M9 5h6M10 2v5C5 10 5 13 8 18l2 2v2h4v-2l2-2c3-5 3-8-2-11V2M7 9C0 4 0 16 7 14M17 9c7-5 7 7 0 5M7 12h10M8 17h8',
    olive:'M4 22 19 3M7 18Q1 18 2 12q6-1 5 6ZM11 13q-6 0-5-6 6 0 5 6ZM15 8q-5-2-3-7 6 2 3 7ZM10 15q1 6 6 3-1-5-6-3ZM14 10q3 5 7 1-3-5-7-1M19 3h.01',
    loom:'M5 2v20M19 2v20M3 5h18M3 19h18M8 5v14M12 5v14M16 5v14M6 9h12M6 15h12M4 12h16',
    home:'M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9',
    capture:'M12 3v18M3 12h18', agenda:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4M17 3v4M3 10h18M7 14h2M15 14h2M7 17h2',
    focus:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2', library:'M3 13v-2a9 9 0 0 1 18 0v2M3 12h4v8H5a2 2 0 0 1-2-2v-6ZM21 12h-4v8h2a2 2 0 0 0 2-2v-6Z',
    tools:'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z',
    voice:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0V5ZM5 11v1a7 7 0 0 0 14 0v-1M12 19v3M8 22h8',
    arrow:'M5 12h14M14 7l5 5-5 5', close:'m6 6 12 12M18 6 6 18', check:'m5 12 4 4L19 6',
    settings:'M12 8a4 4 0 1 0 .01 0M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z',
    owl:'M5 5 3 2v9c0 6 3 10 9 11 6-1 9-5 9-11V2l-2 3M5 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0ZM11 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0ZM9 8h.01M15 8h.01M10 15l2 2 2-2',
    pause:'M8 4v16M16 4v16', play:'m8 4 12 8-12 8Z', edit:'m4 16-1 5 5-1L21 7l-4-4ZM14 6l4 4', trash:'M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
    sun:'M12 8a4 4 0 1 0 .01 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
    leaf:'M4 20C-2 6 9 2 21 3c-1 11-3 18-14 15M4 20 16 8', link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
    file:'M5 3h9l5 5v13H5ZM14 3v6h5M8 13h8M8 17h6', cloud:'M6 18a5 5 0 1 1 0-10 7 7 0 0 1 13 2 4 4 0 1 1-1 8H6Z',
    shield:'M12 3 3 7v6c0 4 4 7 9 9 5-2 9-5 9-9V7ZM8 12l3 3 5-6', download:'M12 3v12M7 10l5 5 5-5M4 16v5h16v-5',
    bell:'M5 17h14l-2-4V8A5 5 0 0 0 7 8v5ZM10 21h4M3 6l2-3M19 3l2 3', mail:'M3 5h18v14H3Zm0 1 9 7 9-7',
    battery:'M3 7h16v10H3ZM22 10v4M6 10v4M9 10v4M12 10v4', anchor:'M12 6v15M5 11H2v3a10 10 0 0 0 20 0v-3h-3M12 1a3 3 0 1 0 .01 0',
    moon:'M20 15A9 9 0 0 1 9 3 9 9 0 1 0 20 15Z', dice:'M4 4h16v16H4ZM8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01',
    share:'M12 15V3M7 8l5-5 5 5M5 12v9h14v-9', search:'M10 3a7 7 0 1 0 .01 0M15 15l6 6', help:'M12 3a9 9 0 1 0 .01 0M9 9a3 3 0 1 1 4 3l-1 1v2M12 18h.01', volume:'M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14'
  };
  const icon = (name, cls='') => name==='owl' ? `<img class="owl-portrait ${cls}" src="./cine/canario.webp" alt="" width="28" height="28">` : `<svg class="icon ${cls} ${['ship','scroll','lyre','amphora','olive','loom'].includes(name)?'greek-icon':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name] || paths.leaf}"/></svg>`;
  const btn = (label, action, id='', cls='secondary small') => `<button class="${cls}" aria-label="${e(label.replace(/<[^>]*>/g,'').trim()||({dictate:'Dictar en este campo','note-delete':'Eliminar nota','media-delete':'Eliminar enlace','routine-delete':'Eliminar ritual'}[action])||'Abrir opción')}" data-action="${action}"${id ? ` data-id="${e(id)}"` : ''}>${label}</button>`;
  const navBtn = (label, view, symbol=view, cls='secondary') => `<button class="${cls}" data-nav="${view}">${icon(({home:'ship',capture:'scroll',library:'lyre',tools:'amphora'})[symbol]||symbol)}${label}</button>`;
  const external = (url,label,cls='button secondary small') => `<a class="${cls}" href="${e(url)}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow')}</a>`;
  const empty = (title,detail,symbol='leaf') => `<div class="empty">${icon(symbol)}<strong>${title}</strong>${detail}</div>`;
  const heading = (kicker,title,description,action='') => `<div class="page-head"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="subtitle">${description}</p></div>${action}</div>${helpPanel(current)}`;
  const formField = (label,name,type='text',value='',extra='') => `<label class="field"><span>${label}</span><input name="${name}" type="${type}" value="${e(value)}" ${extra}></label>`;
  const options=(list,current)=>list.map(x=>`<option value="${e(Array.isArray(x)?x[0]:x)}" ${current===(Array.isArray(x)?x[0]:x)?'selected':''}>${e(Array.isArray(x)?x[1]:x)}</option>`).join('');
  const names = {social:'Tiempo en redes',about:'Acerca de Nóstos',recordings:'Grabaciones',calendar:'Calendario',privacy:'Privacidad',home:'Hoy',capture:'Captura',agenda:'Agenda',focus:'Foco',library:'Biblioteca',tools:'Tu espacio',assistant:'El canario',integrations:'Conexiones',settings:'Ajustes',guide:'Guía de Nóstos',calm:'Calma',routines:'Rutinas',c1:'OneMira C1',wellbeing:'Energía y sentidos',voice:'Comandos de voz'};
  let state, storageFailure=false;
  try {const saved=localStorage.getItem(KEY);state=saved?C.normalize(JSON.parse(saved)):C.initial();}
  catch {state=C.initial();storageFailure=true;}
  let current='home',filter='today',noteFilter='all',query='',chat=[],aiKey='',aiBusy=false,abortAI=null;
  let undoState=null,undoTimer,toastTimer,installPrompt=null,recognition=null,speechTarget=null;
  let focusedTaskId='',audioContext=null,soundNode=null,soundGain=null,localAudioURL='',groundStep=0;
  let previousDay=C.today(),timerAnnounced=false,importDraft=null,readController=null,modalFocus=null;
  const dateLabel = date => new Intl.DateTimeFormat('es-ES',{weekday:'short',day:'numeric',month:'short'}).format(new Date(date+'T12:00:00'));
  const sorted = list => [...list].sort((a,b)=>a.date.localeCompare(b.date)||(a.time||'99:99').localeCompare(b.time||'99:99')||Number(b.priority)-Number(a.priority));
  const pending = () => sorted(state.tasks.filter(t=>!t.completed&&t.date<=C.today()));
  const findTask = id => state.tasks.find(t=>t.id===id);
  const selectedTask = () => findTask(focusedTaskId) || pending().find(t=>t.priority) || pending()[0];
  function persist() {
    try {localStorage.setItem(KEY,JSON.stringify(state));return true;}
    catch {storageFailure=true;toast('No se ha podido guardar. Exporta una copia antes de cerrar.');return false;}
  }
  function mutate(fn,message='Guardado',undo=false) {
    if(undo){undoState=structuredClone(state);clearTimeout(undoTimer);undoTimer=setTimeout(()=>{undoState=null;},15000);}
    fn(); const saved=persist();render();if(saved&&message){toast(message,undo);sayStatus(message);if(commandParts.length)setTimeout(()=>{if(!$('#modal').open)modal('Quedan peticiones por revisar',`<p>${commandParts.length} pendientes. Siguiente: ${e(commandParts[0])}</p>${btn('Revisar la siguiente','next-command','','')}${btn('Dejarlo aquí','clear-command-parts','','secondary')}`);},200);}
  }
  function toast(text,undo=false) {
    clearTimeout(toastTimer);$('#toast').innerHTML=`<span>${e(text)}</span>${undo?btn('Deshacer','undo','','quiet'):''}`;$('#toast').hidden=false;
    toastTimer=setTimeout(()=>{$('#toast').hidden=true;},undo?15000:5500);
  }
  function applyPreferences() {
    document.documentElement.dataset.theme=state.settings.theme;
    document.documentElement.classList.toggle('large-text',state.settings.large);
    document.body.classList.toggle('calm-mode',state.settings.calm);
    document.body.classList.toggle('motion',state.settings.motion);
  }
  function navigate(view,focus=true) {
    if(!names[view])view='tools';
    current=view;query='';history.replaceState(null,'','#'+view);render();window.scrollTo({top:0});if(focus)$('#main').focus({preventScroll:true});
  }
  function navigation() {
    const main=[['home','Hoy','home'],['capture','Captura','capture'],['agenda','Agenda','agenda'],['calendar','Calendario','agenda'],['focus','Foco','focus'],['social','Redes','focus'],['library','Biblioteca','library'],['recordings','Grabaciones','voice'],['tools','Tu espacio','tools']];
    $('#sidebar').innerHTML=`<a class="brand" href="#home" data-nav="home" lang="el">Νόστος</a><div class="brand-sub">GUÁRDAME EL SITIO</div><nav>${main.map(([v,l,s])=>navBtn(l,v,s,'nav-link '+(current===v?'active':''))).join('')}</nav><div class="nav-label">A tu lado</div><nav>${navBtn('El canario','assistant','owl','nav-link '+(current==='assistant'?'active':''))}${navBtn('Conexiones','integrations','link','nav-link '+(current==='integrations'?'active':''))}</nav><div class="sidebar-bottom"><nav>${btn(icon('play')+' Guárdame el sitio','movie','','nav-link')}${navBtn('Guía rápida','guide','help','nav-link')}${navBtn('Acerca de Nóstos','about','owl','nav-link')}${navBtn('Ajustes','settings','settings','nav-link')}</nav><div class="profile"><span class="avatar">${state.settings.photo?`<img src="${e(state.settings.photo)}" alt="">`:e((state.settings.name||'N')[0].toUpperCase())}</span><div><div class="text-small">${e(state.settings.name||'Tu espacio')}</div><div class="tiny muted">Un paso cada vez</div></div></div></div>`;
    $('#mobileNav').innerHTML=[['home','Hoy','home'],['capture','Captura','capture'],['agenda','Agenda','agenda'],['library','Escucha','library'],['tools','Más','tools']].map(([v,l,s])=>navBtn(l,v,s,current===v||(v==='tools'&&!['home','capture','agenda','library'].includes(current))?'active':'')).join('');
    document.querySelectorAll('[data-nav]').forEach(el=>{if(el.dataset.nav===current)el.setAttribute('aria-current','page');});
    $('#breadcrumb').textContent='Νόστος / '+names[current];$('#voiceIcon').innerHTML=icon('voice');
    $('#networkStatus').innerHTML=`<i></i> ${navigator.onLine?'En este dispositivo':'Sin conexión'}`;
  }
  function taskRow(t) {
    return `<div class="task ${t.completed?'completed':''}"><button class="check-button ${t.completed?'done':''}" data-action="task-toggle" data-id="${e(t.id)}" aria-label="${t.completed?'Reabrir':'Completar'}: ${e(t.title)}">${t.completed?icon('check'):''}</button><div class="task-body"><div class="task-title">${e(t.title)}</div><div class="task-meta">${t.time?`<span class="task-time">${t.time}</span>`:''}<span>${e(t.category)}</span><span>· ${t.duration} min</span>${t.date<C.today()&&!t.completed?'<span class="tag gold">Por recolocar</span>':''}${t.priority?'<span class="tag green">Prioridad</span>':''}${t.seriesId?'<span title="Pertenece a una serie">↻</span>':''}</div></div><button class="icon-button" data-action="task-menu" data-id="${e(t.id)}" aria-label="Opciones de ${e(t.title)}">${icon('edit')}</button></div>`;
  }
  function art() {return `<img class="hero-art odyssey-art" src="./cine/alejandro.webp" alt="" width="1536" height="1024" fetchpriority="high">`;}
  function homePage() {
    const due=pending(),t=selectedTask(),done=state.tasks.filter(t=>t.date===C.today()&&t.completed).length,total=state.tasks.filter(t=>t.date===C.today()).length;
    const plan=due.filter(t=>t.date===C.today()),minutes=plan.reduce((s,t)=>s+t.duration,0),limit=state.settings.capacity;
    const next=sorted(state.tasks.filter(t=>!t.completed&&t.date>=C.today()&&t.time))[0];
    return heading(dateLabel(C.today()),`Tu día, a tu ritmo.`,`Χαῖρε${state.settings.name?', '+e(state.settings.name):''}. No tienes que resolverlo todo ahora.`,btn(icon('capture')+' Nueva tarea','new-task','','secondary'))+
      `<section class="card home-access mb" aria-labelledby="homeAccess"><div class="row between"><h2 id="homeAccess">A mano</h2><span class="tiny muted">Nóstos 3.4.0</span></div><div class="row mt">${btn(icon('play')+' Ver el corto','movie','','secondary small')}${btn(icon('help')+' Videoguía','guide-screen','','secondary small')}${btn(icon('shield')+' Pedir espacio','frases','','secondary small')}${btn(icon('home')+' Mi bienvenida','welcome','','secondary small')}${navBtn('Mi nombre y foto','settings','settings','secondary small')}${navBtn('Tiempo en redes','social','focus','secondary small')}${navBtn('PASEN / Séneca','integrations','link','secondary small')}${navBtn('Mi calendario','calendar','agenda','secondary small')}${navBtn('Grabar y resumir','recordings','voice','secondary small')}</div></section><div class="grid asymmetric mb"><section class="card hero"><div class="hero-content"><div class="eyebrow">Ἀρχή · UN PEQUEÑO COMIENZO</div><h2>${t?e(t.title):'Un rato para ti.'}</h2><p>${t?'Un espacio para esta tarea. Lo demás puede esperar.':'Elige un paso pequeño. Cinco minutos también cuentan.'}</p>${btn(icon('play')+' Entrar en foco','start-focus',t?.id||'','')}<div class="tiny">${t?`${t.duration} min estimados · ${e(t.category)}`:'Sin prisa. Sin puntuaciones.'}</div></div>${art()}</section><section class="card"><div class="card-head"><h2>¿Con qué energía llegas?</h2>${icon('battery')}</div><p class="muted text-small">Adapta el plan a lo que puedes dar hoy.</p><div class="energy-options">${[[1,'◔','Baja'],[2,'◑','Media'],[3,'●','Alta']].map(([n,s,l])=>`<button data-action="energy" data-id="${n}" class="${state.settings.energy===n?'active':''}" aria-pressed="${state.settings.energy===n}"><span>${s}</span>${l}</button>`).join('')}</div><div class="row between mt"><span class="text-small muted">Carga prevista para hoy</span><span class="text-small">${minutes} / ${limit} min</span></div><div class="progress-track"><div style="width:${Math.min(100,minutes/limit*100)}%"></div></div><p class="tiny muted mt">${minutes>limit?'Tu plan supera el margen elegido. Puedes mover alguna tarea.':state.settings.energy===1?'Un día de mínimos también es un día válido.':'Deja hueco para imprevistos y descansos.'}</p>${navBtn('Ajustar mi día','wellbeing','arrow','quiet small')}</section></div>
      <div class="shortcut-grid mb">${[['voice','Hablar a Nóstos','Captura sin escribir','voice'],['capture','Soltar una idea','Vacía la memoria','scroll'],['routines','Mis rituales','Inicio y cierre del día','loom'],['calm','Bajar el ruido','Tu refugio tranquilo','olive']].map(([v,l,d,i])=>`<button class="shortcut" data-${v==='voice'?'action':'nav'}="${v}">${icon(i)}<span>${l}</span><small>${d}</small></button>`).join('')}</div>
      <div class="grid asymmetric"><section class="card"><div class="card-head"><h2>Lo esencial de hoy</h2><span class="tag">${done} completadas hoy</span></div>${due.length?due.slice(0,3).map(taskRow).join(''):empty('Un espacio despejado','Añade una tarea o disfruta del margen.','sun')}<div class="row between mt">${navBtn('Ver mi agenda','agenda','arrow','quiet small')}<span class="tiny muted">${due.length>3?`${due.length-3} más en la agenda`:total?`${done} de ${total} del día`:''}</span></div></section><section class="card"><div class="card-head"><h2>En el horizonte</h2>${icon('agenda')}</div>${next?`<div class="eyebrow">${e(dateLabel(next.date))} · ${next.time}</div><h3>${e(next.title)}</h3><p class="muted text-small">${e(next.category)} · ${next.duration} minutos previstos</p>${btn('Preparar recordatorio','task-calendar',next.id,'secondary small')}`:empty('Sin citas con hora','Tu próxima cita aparecerá aquí.','agenda')}<div class="mt notice">${state.lastBackup?`Última copia: ${e(new Date(state.lastBackup).toLocaleDateString('es-ES'))}`:'Tus datos viven en este navegador. Guarda una copia para llevarlos a otro dispositivo.'} ${navBtn('Mis copias','settings','download','quiet small')}</div></section></div>`;
  }
  function capturePage() {
    const notes=state.notes.filter(n=>(noteFilter==='all'||n.kind===noteFilter)&&(!query||n.text.toLowerCase().includes(query.toLowerCase())));
    const labels={idea:'Idea',context:'Miga de pan',audio:'Nota de escucha',c1:'OneMira C1'};
    return heading('ΜΝΉΜΗ · MEMORIA','Fuera de tu cabeza.','Ideas, pendientes y contexto. Aquí pueden esperar.')+`<section class="card mb"><form id="captureForm"><div class="grid two form-grid"><label class="field"><span>¿Qué estás guardando?</span><select name="kind">${options(Object.entries(labels),'idea')}</select></label><div class="row" style="justify-content:flex-end">${btn(icon('voice')+' Dictar','dictate','captureText','secondary small')}</div></div><label for="captureText">Tu nota</label><textarea id="captureText" name="text" required maxlength="20000" placeholder="Una idea para clase, un pendiente, el punto en el que te has quedado…"></textarea><div class="row between mt"><span class="tiny muted">Se guarda solo cuando tú lo decides.</span><button type="submit">${icon('capture')} Guardar nota</button></div></form></section><div class="row between mb"><div class="segments">${[['all','Todo'],['idea','Ideas'],['context','Migas'],['audio','Escucha'],['c1','C1']].map(([k,l])=>btn(l,'note-filter',k,'small '+(noteFilter===k?'active':''))).join('')}</div><input aria-label="Buscar notas" id="noteSearch" type="search" placeholder="Buscar en tus notas" value="${e(query)}" style="max-width:280px"></div><div id="notesResults" class="note-list">${noteCards(notes,labels)}</div>`;
  }
  function noteCards(notes,labels={idea:'Idea',context:'Miga de pan',audio:'Escucha',c1:'OneMira C1'}) {
    return notes.length?[...notes].reverse().map(n=>`<article class="card"><div class="row between mb"><span class="tag gold">${labels[n.kind]||'Nota'}</span><span class="tiny muted">${e(new Date(n.created).toLocaleDateString('es-ES'))}</span></div><div class="note">${e(n.text)}</div><div class="note-tools"><div class="row gap8">${btn('Crear tarea','note-to-task',n.id,'quiet small')}${btn(icon('volume'),'read-note',n.id,'icon-button')}</div><div class="row gap8"><button class="icon-button" aria-label="Editar nota" data-action="note-edit" data-id="${e(n.id)}">${icon('edit')}</button><button class="icon-button" aria-label="Eliminar nota" data-action="note-delete" data-id="${e(n.id)}">${icon('trash')}</button></div></div></article>`).join(''):empty('La memoria tiene espacio','Guarda tu primera nota.','capture');
  }
  function agendaPage() {
    let tasks=sorted(state.tasks.filter(t=>filter==='done'?t.completed:!t.completed));
    if(filter==='today')tasks=tasks.filter(t=>t.date<=C.today());
    if(filter==='week')tasks=tasks.filter(t=>t.date>=C.today()&&t.date<=C.addDays(C.today(),7));
    if(query)tasks=tasks.filter(t=>[t.title,t.category,t.notes].join(' ').toLowerCase().includes(query.toLowerCase()));
    const days=[...new Set(tasks.map(t=>t.date))];
    return heading('ΚΑΙΡΌΣ · EL MOMENTO OPORTUNO','Tu agenda, con margen.','Citas y tareas juntas. Lo pendiente se puede recolocar.',btn(icon('capture')+' Añadir','new-task','',''))+`<div class="row between mb"><div class="segments">${[['today','Hoy y pendientes'],['week','7 días'],['all','Todo'],['done','Completadas']].map(([k,l])=>btn(l,'agenda-filter',k,'small '+(filter===k?'active':''))).join('')}</div><div class="row gap8">${btn(icon('voice')+' Dictar','voice','','secondary small')}${navBtn('Ver calendario','calendar','agenda','secondary small')}${btn(icon('download')+' Exportar .ics','export-calendar','','secondary small')}</div></div><div class="mb"><input type="search" id="agendaSearch" aria-label="Buscar en agenda" placeholder="Buscar tarea, cita o categoría" value="${e(query)}"></div><div id="agendaResults" class="stack">${agendaGroups(tasks,days)}</div><div class="notice mt">Los avisos de la web funcionan mientras puede ejecutarse. Para recordatorios con la pantalla bloqueada, abre una tarea y pulsa <strong>Calendario con aviso</strong>; importa el archivo en tu calendario y comprueba que sus notificaciones estén activadas.</div>`;
  }
  function agendaGroups(tasks,days) {return tasks.length?days.map(d=>`<section class="card"><div class="card-head"><h2>${d===C.today()?'Hoy':e(dateLabel(d))}</h2><span class="tag ${d<C.today()?'gold':''}">${d<C.today()?'Pendiente de recolocar':tasks.filter(t=>t.date===d).length+(tasks.filter(t=>t.date===d).length===1?' tarea':' tareas')}</span></div>${tasks.filter(t=>t.date===d).map(taskRow).join('')}</section>`).join(''):empty('Sin tareas en esta vista','Puedes añadir una nueva o cambiar el filtro.','agenda');}
  function focusPage() {
    const t=state.timer;
    return heading('ΠΡΟΣΟΧΉ · ATENCIÓN','Una cosa. Este momento.','Puedes hacer menos, parar o volver a empezar.')+`<div class="grid asymmetric"><section class="card center"><div class="eyebrow">${t?'TU SESIÓN':'PREPARA TU ESPACIO'}</div><h2>${e(t?.title||selectedTask()?.title||'Un pequeño comienzo')}</h2><div class="timer-circle" id="timerCircle"><div class="timer-inner"><span class="time" id="timerDisplay">10:00</span><span class="tiny muted" id="timerLabel">A tu ritmo</span></div></div><div class="segments row" style="justify-content:center">${[2,5,10,25,45].map(n=>btn(n+' min','timer-preset',String(n),'small')).join('')}</div><div class="row mt" style="justify-content:center">${btn(icon(t?.endAt?'pause':'play')+(t?.endAt?' Pausar':' Empezar / continuar'),'timer-toggle','','')}${btn('Reiniciar','timer-reset','','secondary')}</div><div class="row mt" style="justify-content:center">${btn('Tarea terminada','focus-complete','','secondary')}${btn('Guardar dónde me quedo','breadcrumb','','quiet small')}</div><p class="tiny muted mt">El tiempo se recalcula al volver. El aviso puede retrasarse si Android suspende la app.</p></section><div class="stack"><section class="card"><div class="card-head"><h2>Antes de empezar</h2>${icon('owl')}</div><div class="steps"><div><p>Abre solo el material que necesitas ahora.</p></div><div><p>Deja a mano agua y lo que te ayude a estar cómodo.</p></div><div><p>Haz el primer gesto. No necesitas terminar el proyecto.</p></div></div>${btn('Desbloquear el primer paso','open-tool','micropaso','secondary full mt')}</section><section class="card"><h2>Una compañía discreta</h2><p class="muted text-small">Puedes elegir silencio o un sonido suave. Tú controlas el volumen.</p>${btn('Sonidos de fondo','open-tool','sound','secondary full')}${btn('Puente de transición · 2 min','transition','','quiet full')}</section></div></div>`;
  }
  function libraryPage() {
    return heading('ἈΚΡΌΑΣΙΣ · ESCUCHA','Tu pequeña biblioteca.','Guarda enlaces y conserva la idea que no quieres perder.',btn(icon('capture')+' Enlace','media-add','',''))+`<div class="grid three mb">${[['YouTube','Vídeos y listas','https://www.youtube.com/','▷'],['Audible','Tu biblioteca','https://www.audible.es/library','a'],['iVoox','Podcasts y programas','https://www.ivoox.com/','i']].map(([n,d,u,s])=>`<div class="card"><div class="service"><div class="service-mark">${s}</div><div><h3>${n}</h3><p>${d}</p></div></div><div class="mt">${external(u,'Abrir '+n)}</div></div>`).join('')}</div><div class="grid asymmetric"><section class="card"><h2>Reproductor</h2><p class="muted text-small">Abre un enlace guardado o escucha un archivo de audio de tu dispositivo.</p><div id="playerArea">${empty('Elige qué escuchar','La reproducción empieza cuando tú la pidas.','library')}</div><label class="button secondary mt" for="localAudio">${icon('file')} Elegir audio local</label><input id="localAudio" type="file" accept="audio/*" hidden><div class="notice mt">Audible se escucha en su servicio. YouTube usa su reproductor oficial o la aplicación que Android tenga asociada al enlace; Nóstos no activa Premium, elimina anuncios ni modifica otras apps.</div></section><section class="card"><h2>Captura de escucha</h2><form id="listenForm">${formField('Libro / episodio','source','text','','maxlength="300"')}<div class="grid two form-grid">${formField('Minuto o capítulo','position','text','','placeholder="12:35 o capítulo 3" maxlength="80"')}<div class="row">${btn(icon('voice')+' Dictar','dictate','listenNote','secondary small')}</div></div><label for="listenNote">La idea</label><textarea id="listenNote" name="text" required maxlength="10000" placeholder="¿Qué te llevas de esta escucha?"></textarea><button class="mt" type="submit">Guardar nota</button></form></section></div><h2 class="mt">Enlaces guardados</h2><div class="note-list">${state.media.length?state.media.map(m=>`<article class="card"><div class="row between"><span class="tag">${C.youtube(m.url)?'YouTube':C.ivoox(m.url)?'iVoox':new URL(m.url).hostname}</span>${btn(icon('trash'),'media-delete',m.id,'icon-button')}</div><h3 class="mt">${e(m.title)}</h3>${m.position?`<p class="muted text-small">Punto de escucha: ${e(m.position)}</p>`:''}<div class="row gap8">${C.youtube(m.url)||C.ivoox(m.url)?btn(icon('play')+' Reproducir','media-play',m.id,'secondary small'):''}${external(m.url,'Abrir')}${btn('Editar / marcar punto','media-edit',m.id,'quiet small')}</div></article>`).join(''):empty('Tu colección comienza aquí','Guarda un vídeo, un libro o un episodio.','library')}</div>`;
  }
  const toolList=[
    ['micropaso','Desbloqueador','Un primer gesto concreto.','play'],['alarm','Alarmas','Aviso en pantalla y exportación al calendario.','bell'],['breadcrumb','Migas de pan','Deja el contexto para tu yo de después.','file'],
    ['oracle','Oráculo','Elige entre opciones de poco riesgo.','dice'],['transition','Puente de transición','Dos minutos para cambiar de actividad.','focus'],['break','Rompe-bucles','Una pausa sin destellos ni sobresaltos.','pause'],
    ['shields','Escudos profesionales','Límites claros, listos para copiar.','shield'],['email','Correo sin distracciones','Prepara un borrador para familias o alumnado.','mail'],['hermit','Modo ermitaño','Una salida del radar, a tu medida.','moon'],
    ['ground','Ancla 5–4–3–2–1','Observa tu entorno. Puedes saltar sentidos.','anchor'],['body','Interocepción','Un momento para atender al cuerpo.','leaf'],['reward','Menú de descanso','Opciones según tu energía.','sun'],
    ['shred','Trituradora mental','Escribe, deja ir y limpia el espacio.','trash'],['sound','Sonido suave','Silencio, ruido suave o tono regulable.','volume'],['refuge','Apagón visual','Un espacio oscuro, sin animaciones.','moon']
  ];
  function toolsPage() {return heading('ἈΓΟΡΆ · TU ESPACIO','Todo a mano.','Elige lo que necesitas; no tienes que usarlo todo.')+`<div class="shortcut-grid mb">${[['social','Tiempo en redes','focus'],['recordings','Grabar y resumir','voice'],['calendar','Calendario propio','agenda'],['routines','Rituales cotidianos','sun'],['wellbeing','Energía y sentidos','battery'],['assistant','El canario','owl'],['integrations','Conexiones','link']].map(([v,l,i])=>`<button class="shortcut" data-nav="${v}">${icon(i)}<span>${l}</span></button>`).join('')}</div><div class="tool-grid">${toolList.map(([id,title,desc,i])=>`<button class="tool" data-action="open-tool" data-id="${id}">${icon(i)}<span>${title}</span><small>${desc}</small></button>`).join('')}</div><div class="row mt">${navBtn('Ajustes y copias','settings','settings')}${navBtn('Guía rápida','guide','help')}${btn(icon('voice')+' Comandos de voz','voice','','secondary')}</div>`;}
  function routinesPage() {
    return heading('ἜΘΟΣ · HÁBITO','Rituales que te sostienen.','Listas que vuelven a empezar cada día, sin rachas.',btn('Crear ritual','routine-add','',''))+`<div class="grid two">${state.routines.map(r=>{const done=state.routineDone[C.today()+'_'+r.id]||[];return `<section class="card"><div class="card-head"><h2>${e(r.title)}</h2>${btn(icon('trash'),'routine-delete',r.id,'icon-button')}</div>${r.steps.map((s,i)=>`<label class="check-row"><input type="checkbox" data-routine="${e(r.id)}" data-index="${i}" ${done.includes(i)?'checked':''}><span>${e(s)}</span></label>`).join('')}<div class="row between mt"><span class="tiny muted">${done.length} de ${r.steps.length}</span>${btn('Editar','routine-edit',r.id,'quiet small')}${btn('Reiniciar hoy','routine-reset',r.id,'quiet small')}</div></section>`;}).join('')}</div>`;
  }
  function wellbeingPage() {
    const latest=state.checkins.at(-1)||{social:50,light:20,noise:20,tension:20};
    return heading('ΜΈΤΡΟΝ · MEDIDA','Escucha cómo llegas.','Un registro personal para ajustar el día, sin diagnósticos.')+`<form id="wellbeingForm" class="grid two"><section class="card"><h2>Energía y margen</h2><label class="field"><span>Energía disponible</span><select name="energy">${options([['1','Baja · un día de mínimos'],['2','Media · lo esencial'],['3','Alta · con descansos']],String(state.settings.energy))}</select></label>${formField('Minutos que quieres reservar para tareas hoy','capacity','number',state.settings.capacity,'min="10" max="480" step="5" required')}<label>Batería social <output id="socialValue">${latest.social}</output> / 100<input type="range" name="social" min="0" max="100" value="${latest.social}" data-output="socialValue"></label><p class="tiny muted">Tu valoración sirve para elegir; no te obliga a aceptar ni cancelar planes.</p></section><section class="card"><h2>¿Qué está pesando?</h2>${[['light','Luz y estímulos visuales'],['noise','Ruido'],['tension','Tensión corporal']].map(([k,l])=>`<label class="field"><span>${l} · <output id="${k}Value">${latest[k]}</output> / 100</span><input type="range" name="${k}" min="0" max="100" value="${latest[k]}" data-output="${k}Value"></label>`).join('')}<button type="submit">Guardar registro de hoy</button></section></form><section class="card mt"><h2>Últimos registros</h2><div class="stack">${state.checkins.length?state.checkins.slice(-7).reverse().map(c=>`<div class="row between"><span class="text-small">${dateLabel(c.date)}</span><span class="tiny muted">Energía ${['','baja','media','alta'][c.energy]} · social ${c.social}/100 · ruido ${c.noise}/100</span></div>`).join(''):'<p class="muted text-small">Cuando guardes un registro, aparecerá aquí.</p>'}</div></section>`;
  }
  function calmPage() {return `<section class="card calm-card"><div class="eyebrow">ΛΙΜΉΝ · TU REFUGIO</div><h1>Ahora, menos.</h1><p class="muted">No tienes que resolver nada en este instante.<br>Busca una postura cómoda y un lugar que te resulte seguro.</p><div class="breath" aria-hidden="true"></div><p>Respira a tu ritmo.<br><span class="muted text-small">Sin retener el aire. Puedes omitir este ejercicio.</span></p><div class="stack mt">${btn('Reducir la luz de esta pantalla','refuge','','secondary')}${btn('Anclarme al entorno','open-tool','ground','secondary')}${btn('Detener todos los sonidos de Nóstos','silence','','quiet')}${navBtn('Volver a mi día','home','arrow','quiet')}</div><p class="tiny muted mt">Este refugio no silencia el teléfono ni otras aplicaciones.</p></section>`;}
  function integrationsPage() {return heading('ΓΈΦΥΡΑΙ · PUENTES','Tus herramientas, cerca.','Cada conexión muestra exactamente lo que permite hacer.')+`<div class="grid two"><section class="card"><div class="service"><div class="service-mark">C1</div><div><h3>OneMira C1</h3><p>Importación de notas · manual</p></div></div><p class="muted text-small mt">Trae las transcripciones TXT o Markdown que exportes de OneMira. Revisa los pendientes detectados antes de convertirlos en tareas.</p>${navBtn('Importar una transcripción','c1','file')}<p class="tiny muted mt">Sin emparejamiento Bluetooth directo ni sincronización MCP en esta web.</p></section><section class="card"><div class="service"><div class="service-mark">△</div><div><h3>Google Drive</h3><p>Copias mediante archivos · manual</p></div></div><p class="muted text-small mt">Exporta o comparte tu copia con Drive desde Android. Para recuperarla, descárgala y usa Importar copia en Nóstos.</p><div class="row">${btn('Compartir copia','share-backup','','secondary')}${external('https://drive.google.com/drive/my-drive','Abrir Drive')}</div><p class="tiny muted mt">Sin lectura de tu cuenta ni sincronización automática.</p></section><section class="card"><div class="service"><div class="service-mark">Σ</div><div><h3>PASEN e iSéneca</h3><p>Alumnado, familias y profesorado</p></div></div><p class="muted text-small mt">El alumnado y las familias pueden usar PASEN o iPasen. El profesorado dispone de Séneca e iSéneca. En Nóstos puedes preparar tus propias tareas y recordatorios.</p><div class="row">${external('https://seneca.juntadeandalucia.es/seneca/jsp/portalpasen/portalpasen.jsp','PASEN · alumnado y familias')}${external('https://www.juntadeandalucia.es/organismos/educacion/areas/educacion-familias/pasen.html','iPasen · información oficial')}${external('https://seneca.juntadeandalucia.es/seneca/','Séneca · profesorado')}${external('https://www.juntadeandalucia.es/datosabiertos/portal/aplicaciones/buscador-apps/detalle/101659.html','iSéneca · información oficial')}</div><p class="tiny muted mt">Nóstos no lee alumnado, faltas, calificaciones ni mensajes.</p></section><section class="card"><div class="service"><div class="service-mark">◷</div><div><h3>Calendario del móvil</h3><p>Exportación .ics con aviso</p></div></div><p class="muted text-small mt">Lleva tus citas al calendario. Las citas con hora incluyen un aviso diez minutos antes; las tareas sin hora se exportan como días completos.</p>${btn('Exportar agenda pendiente','export-calendar','','secondary')}<p class="tiny muted mt">Importación manual. Los cambios posteriores no se sincronizan.</p></section></div><section class="card mt"><h2>Escucha y educación</h2><div class="row">${external('https://www.youtube.com/','YouTube')}${external('https://www.audible.es/library','Audible')}${external('https://www.ivoox.com/','iVoox')}${external('https://educacionadistancia.juntadeandalucia.es/','Educación a distancia')}</div><p class="tiny muted mt">Los enlaces usan la asociación de aplicaciones que tengas configurada en Android. El acceso y la reproducción dependen de cada servicio.</p></section>`;}
  function c1Page() {return heading('ΜΝΉΜΗ · DEL C1 A TU DÍA','Tu voz se convierte en contexto.','Importa, revisa y decide qué merece entrar en tu agenda.')+`<div class="grid asymmetric"><section class="card"><form id="c1Form"><div class="row between mb"><h2>Transcripción o nota</h2><label for="c1File" class="button secondary small">${icon('file')} Importar archivo</label><input id="c1File" type="file" accept=".txt,.md,.srt,.vtt,text/plain,text/markdown" hidden></div><label for="c1Text">Pega aquí una exportación de OneMira</label><textarea id="c1Text" name="text" required maxlength="200000" style="min-height:260px" placeholder="Pega tus notas. Los elementos ‘- [ ]’ y las líneas ‘Tarea:’, ‘Pendiente:’ o ‘Acuerdo:’ se propondrán para revisar."></textarea><button type="submit" class="mt">Revisar e importar</button></form></section><section class="card"><h2>Cuando llegue tu C1</h2><div class="steps"><div><p>Activa y sincroniza el dispositivo con la aplicación OneMira en tu ordenador.</p></div><div><p>Exporta la transcripción en TXT o Markdown. Llévala al móvil mediante un archivo, Drive o texto copiado.</p></div><div><p>Impórtala aquí. Elige qué acciones guardar y comprueba sus fechas.</p></div></div><div class="notice mt">Esta importación se procesa en el navegador. No envía la grabación ni el texto a una IA. La conexión directa C1–Android no se ha probado.</div><div class="mt">${external('https://onemira.com/es/docs','Documentación de OneMira')}</div></section></div>`;}
  const prompts=[['Desglosar','Divide este proyecto en acciones pequeñas y observables. Propón como máximo cinco: '],['Resumir','Resume el siguiente texto en tres ideas claras sin inventar información: '],['Asertividad','Reescribe este mensaje con tono profesional, amable y asertivo, sin disculpas innecesarias: '],['Evidencias propias','Rediseña esta actividad para evaluar el proceso, decisiones y evidencias personales; no prometas que sea imposible resolverla con IA: '],['Texto clásico','Adapta este texto latino o griego para 1º bachillerato. Explica los cambios, conserva el sentido y señala cualquier duda: ']];
  function assistantPage() {return heading('NÓSTOS · A TU LADO','El canario.','Organiza tu día con tus palabras. Sin clave API.')+`<section class="card mb"><div class="card-head"><h2>Organizar en este dispositivo</h2><span class="tag green">Asistente local</span></div>${organizeForm()}<div class="row mt">${btn('Qué puedo pedir','local-functions','','quiet small')}${navBtn('Privacidad y voz','privacy','shield','quiet small')}</div><label class="check-row mt"><input id="owlSpeechToggle" type="checkbox" ${state.settings.owlSpeech?'checked':''}><span>Que el canario lea las respuestas (voz local)</span></label></section><section class="card mb"><div class="row between"><div><h2>Un primer paso, ahora</h2><p class="muted text-small">Funciona sin clave ni conexión.</p></div>${btn('Desbloquear','open-tool','micropaso','')}</div></section><details><summary>Conversación externa opcional · Groq</summary><div><p class="notice">Esta función anterior necesita conexión y tu clave. Solo úsala si quieres enviar esta conversación a Groq. El asistente local de arriba no la necesita.</p><section class="card"><div class="card-head"><h2>Conversación</h2><span class="tag ${aiKey?'green':''}">${aiKey?'Clave activa en esta sesión':'Sin clave'}</span></div><div class="chat" id="chatBox">${chatHTML()}</div><form id="chatForm"><label for="chatInput">Tu consulta</label><div class="input-row"><textarea id="chatInput" name="text" maxlength="16000" placeholder="¿Qué quieres ordenar?" required></textarea>${btn(icon('voice'),'dictate','chatInput','icon-button')}</div><div class="row between mt"><div class="row">${btn('Clave y modelo','ai-config','','secondary small')}${btn('Borrar conversación','clear-chat','','quiet small')}</div>${aiBusy?btn('Detener','cancel-ai','','secondary'):'<button type="submit">Enviar a Groq '+icon('arrow')+'</button>'}</div></form><div class="segments mt">${prompts.map(([l],i)=>btn(l,'prompt',String(i),'small')).join('')}</div><p class="tiny muted mt">Solo se envía a Groq esta conversación cuando pulsas Enviar. La agenda, las notas y los registros personales no se adjuntan. La clave se conserva en memoria hasta cerrar o recargar.</p></section></div></details>`;}
  function chatHTML(){return chat.length?chat.map((m,i)=>`<div class="message ${m.role==='user'?'user':'ai'}">${e(m.content)}${m.role!=='user'?`<div class="chat-actions">${btn('Leer','read-chat',String(i),'quiet')}${btn('Copiar','copy-chat',String(i),'quiet')}</div>`:''}</div>`).join(''):empty('Empezamos por lo pequeño.','Configura tu propia clave de Groq o usa el desbloqueador local.','owl');}
  function settingsPage() {return heading('ΟἾΚΟΣ · TU CASA','Hazlo tuyo.','Tú decides el ritmo, la apariencia y dónde guardar tus copias.')+`<div class="grid two"><section class="card"><form id="settingsForm"><h2>Tu entorno</h2>${profileControls()}${btn('Ver bienvenida y vídeo','welcome','','secondary small')}${formField('Cómo quieres que te llame','name','text',state.settings.name,'maxlength="40" required')}<label class="field"><span>Apariencia</span><select name="theme">${options([['dark','Egeo nocturno'],['light','Mármol y olivo']],state.settings.theme)}</select></label>${[['owlSpeech','El canario lee sus respuestas con voz local'],['calm','Reducir estímulos visuales'],['large','Letra más grande'],['motion','Animación suave en el refugio y el canario'],['sound','Sonido breve al finalizar temporizadores'],['haptics','Vibración breve (si está disponible)']].map(([k,l])=>`<label class="check-row"><input type="checkbox" name="${k}" ${state.settings[k]?'checked':''}><span>${l}</span></label>`).join('')}<button type="submit" class="mt">Guardar preferencias</button></form></section><div class="stack"><section class="card"><h2>Copias y traslado</h2><p class="muted text-small">Los datos se guardan en este navegador. No se sincronizan entre dispositivos. Una copia contiene tus notas y tu agenda. Los audios se exportan por separado desde Grabaciones.</p><div class="row">${btn('Exportar copia','backup','','secondary')}${btn('Compartir con Drive…','share-backup','','secondary')}</div><label for="backupFile" class="button secondary mt">${icon('file')} Importar copia</label><input id="backupFile" type="file" accept=".json,application/json" hidden><p class="tiny muted mt">Al importar, verás un resumen antes de sustituir los datos. Se ofrecerá una copia de los actuales.</p>${btn('Recuperar datos de Nexus anterior','migrate','','quiet small')}</section><section class="card"><h2>Nóstos en tu móvil</h2><p class="muted text-small">Instala esta web como aplicación desde Chrome. Tendrá icono propio y se abrirá en su ventana.</p>${btn('Instalar / ver instrucciones','install','','secondary')}${btn('Comprobar modo sin conexión','offline-status','','quiet small')}<p class="tiny muted mt">La instalación necesita la web HTTPS; el paquete descargado debe alojarse conservando todos sus archivos. Los servicios externos y la IA necesitan conexión.</p></section><section class="card"><h2>Privacidad y almacenamiento</h2>${navBtn('Dónde están mis datos','privacy','shield','secondary small')}${navBtn('Autoría y créditos','about','owl','secondary small')}<div class="row">${btn('Solicitar conservación de datos','persist-storage','','secondary small')}${btn('Notificaciones de esta web','notifications','','secondary small')}</div><p class="tiny muted mt">La conservación depende del navegador. Las notificaciones de esta versión no son alarmas del sistema ni se programan con la app cerrada.</p></section></div></div>`;}
  function guidePage(){return heading('ΧΆΡΤΗΣ · GUÍA RÁPIDA','Tu mapa de regreso.','Νόστος significa regreso. Este espacio está para ayudarte a volver a lo que eliges.')+`<section class="card mb"><h2>Recorrido general</h2><p>Vídeos con voz y texto incluidos. Puedes pausar y repetir.</p>${btn('Ver vídeo general','tutorial','general','secondary')}${btn('Escuchar la guía general','read-help','general','quiet')}</section><details class="mb"><summary>Ayuda y vídeo de cada función</summary><div>${Object.keys(NostosHelp.data).filter(k=>k!=='general'&&k!=='guide').map(k=>helpPanel(k)).join('')}</div></details><div class="stack">${[
    ['Empieza por tres cosas','<ol><li>En <strong>Hoy</strong>, elige tu energía.</li><li>Suelta los pendientes en <strong>Captura</strong> o dicta una tarea.</li><li>Abre <strong>Foco</strong> y comienza con cinco minutos.</li></ol>'],
    ['El corto y sus escenas','<p>En la bienvenida o en Hoy, pulsa <strong>Ver el corto</strong>. Elige una escena o una frase del texto en español para ir directamente a ella. Al cerrar, este dispositivo recuerda el punto de reproducción. Para empezar de nuevo, pulsa <strong>Desde el inicio</strong>.</p><p>Puedes elegir subtítulos en español o inglés. Con el modo tranquilo, el corto empieza en silencio. En la web necesitas conexión para ver el vídeo.</p>'],
    ['Pedir espacio o compañía','<p>Pulsa el canario y elige <strong>Pedir espacio o compañía</strong>. Escoge lo que necesitas, cambia el texto y pulsa <strong>Copiar mensaje</strong> para pegarlo donde quieras. También puedes leerlo en voz alta. El canario no lo envía.</p>'],
    ['Voz: qué puedes decir','<p>Pulsa el micrófono o Alt + V y permite el acceso si quieres usarlo. Puedes escribir el comando si el dictado no está disponible.</p><ul><li>«Abre la agenda».</li><li>«Canario, apunta una tutoría mañana a las seis de la tarde».</li><li>«Canario, quiero ver el corto».</li><li>«Ver la escena del canario».</li><li>«Necesito espacio».</li><li>«Anota una idea para la clase de latín».</li><li>«Temporizador diez minutos».</li><li>«Pon una alarma a las ocho de la mañana».</li></ul><p>El canario acepta expresiones como «tengo una reunión» o «apúntame». Antes de guardar muestra los datos y el destino. Si una hora es ambigua, te pregunta. Puedes pedir que busque, mueva, complete o elimine una entrada; los cambios se revisan.</p>'],
    ['Agenda, repeticiones y tareas','<p>Crea tareas con fecha, hora opcional, duración, energía y prioridad. Las series tienen el número de repeticiones que elijas. Las mensuales conservan el día de referencia o el último día válido del mes. Puedes editar una cita, actualizar los datos comunes de las pendientes de su serie o borrar la serie pendiente.</p><p>«Mover a mañana» se refiere a mañana desde hoy. Las tareas antiguas aparecen por separado. El contador de hoy no mezcla completadas de otros días.</p>'],
    ['Alarmas y pantalla bloqueada','<p>Los temporizadores guardan su hora de fin y se recalculan al volver. Android puede suspender una web: no dependas de ella como única alarma para una cita importante. Usa <strong>Calendario con aviso</strong> e importa el .ics en un calendario que admita archivos. Si Google Calendar Android no lo abre, impórtalo desde Google Calendar web → Ajustes → Importar y exportar, en vista de ordenador. Comprueba después el aviso y la zona horaria.</p><p>La alarma local ofrece un aviso visual, con sonido y vibración solo si los activas. El modo Calma no cambia los ajustes del teléfono.</p>'],
    ['OneMira C1, YouTube, Audible, Drive e iSéneca','<p>C1: importa exportaciones TXT/Markdown y revisa sus tareas; sin BLE directo. YouTube e iVoox: reproductor oficial bajo demanda. Audible: enlace externo más notas de escucha. Drive: copias compartidas o importadas manualmente. iSéneca: acceso a la aplicación oficial o a Séneca web, sin acceso automático a sus datos.</p>'],
    ['Canario, herramientas y regulación','<p>El canario flota en la esquina. Arrástralo con el dedo para colocarlo donde te resulte cómodo. Tócalo para abrir el asistente, pedir un primer paso o entrar en Calma. Se oculta en Foco, Calma y al reducir estímulos visuales.</p><p>Conservas el desbloqueador, oráculo, migas, puente de transición, rompe-bucles, escudos, correo, ermitaño, ancla, interocepción, descansos, trituradora, tonos y apagón. Se añaden rutinas, registros de energía, foco y copias.</p><p>Los sonidos son opcionales; 432 Hz es solo una frecuencia disponible. Los registros no diagnostican estados de salud. La trituradora limpia el campo y no promete borrar un pensamiento o tratar un síntoma.</p>'],
    ['Nombre, foto y tiempo en redes','<p>En la bienvenida puedes escribir tu nombre y escoger una foto opcional. En Ajustes puedes cambiarlos. El perfil es local: no crea una cuenta ni separa usuarios que compartan el mismo navegador.</p><p>En Tu espacio → Tiempo en redes eliges una referencia diaria y una sesión, o añades minutos manualmente. El reloj no mide otras apps: al terminar confirmas cuánto has usado. Puedes eliminar un registro o cambiar tu referencia sin penalización.</p>'],
    ['Datos, privacidad y migración','<p>Agenda, notas y preferencias quedan en el almacenamiento de este navegador, sin cifrado. Borrar los datos del sitio puede eliminarlos; exporta copias. El archivo de copia también contiene información personal. La clave de Groq y el chat no se incluyen.</p><p>La migración desde Nexus funciona si ambas versiones se abren bajo el mismo origen del navegador. Si usabas otro archivo o dirección, exporta allí tus datos con la herramienta de migración incluida en el paquete.</p><p>El dictado solicita reconocimiento local. Si no está disponible, se intenta el motor local incluido o puedes escribir; no se cambia automáticamente a un proveedor en línea. La lectura usa una voz local de español instalada. Los vídeos incluyen voz y texto.</p>'],
    ['Instalar y trabajar sin conexión','<p>Abre la web en Chrome para Android. Menú ⋮ → Instalar aplicación o Instalar y crear acceso directo. Si aparece solo «Añadir a la pantalla de inicio», puedes crear ese acceso. Tras la primera carga, comprueba el estado sin conexión en Ajustes. El acceso privado puede requerir volver a iniciar sesión con conexión.</p><p>El paquete web conserva todos sus recursos en una carpeta. Para usar micrófono y modo sin conexión, sírvelo mediante HTTPS o localhost. En Safari de iPhone: Compartir → Añadir a la pantalla de inicio. Los datos de cada instalación son independientes: usa una copia para trasladarlos.</p>']
  ].map(([t,b],i)=>`<details ${i===0?'open':''}><summary>${t}</summary><div>${b}</div></details>`).join('')}</div>`;}
  function render() {
    applyPreferences();navigation();document.body.dataset.view=current;
    const views={social:socialPage,about:aboutPage,recordings:()=>heading('ΜΝΉΜΗ · GRABACIONES','Escucha. Recuerda. Organiza.','Audio, transcripción y resumen en este dispositivo.')+NostosRecording.render(),calendar:calendarPage,privacy:privacyPage,home:homePage,capture:capturePage,agenda:agendaPage,focus:focusPage,library:libraryPage,tools:toolsPage,routines:routinesPage,wellbeing:wellbeingPage,calm:calmPage,integrations:integrationsPage,c1:c1Page,assistant:assistantPage,settings:settingsPage,guide:guidePage,voice:()=>{return heading('ΦΩΝΉ · VOZ','Dilo. Revísalo. Listo.','Crea tareas y alarmas, captura notas o muévete por tu espacio.')+btn('Hablar a Nóstos','voice','','');}};
    $('#main').innerHTML=(storageFailure?'<div class="notice mb">No se ha podido leer o guardar el almacenamiento. Conserva la copia original; exporta tus cambios antes de cerrar.</div>':'')+(views[current]||toolsPage)();
    const picture={capture:'boli',focus:'cascos',library:'cascos',social:'amigos',routines:'mesa',agenda:'viaje',assistant:'cocina',about:'amigos',guide:'mesa',recordings:'boli',tools:'viaje'}[current];
    if(picture){
      const head=$('#main .page-head');
      if(head&&!state.settings.calm){
        head.classList.add('still-heading');
        head.insertAdjacentHTML('beforeend',`<img src="./cine/${picture}.webp" alt="" class="still-photo" loading="lazy">`);
      }
    }
    if(['assistant','tools','library','about'].includes(current))$('#main .page-head')?.insertAdjacentHTML('afterend',`<div class="row mb">${btn(icon('play')+' Ver Guárdame el sitio','movie','','secondary small')}${btn('Pedir espacio o compañía','frases','','secondary small')}</div>`);
    if(current==='assistant')$('#main [data-action="movie"]')?.insertAdjacentHTML('afterend',btn('Ver al canario en el corto','bird-scene','','secondary small'));
    if(current==='calm')$('#main').insertAdjacentHTML('afterbegin',helpPanel('calm'));
    updateTimer();updateSocial();
  }
  function modal(title,body) {
    if(!$('#modal').open)modalFocus=document.activeElement;
    $('#dialogContent').innerHTML=`<div class="dialog-head"><h2 id="dialogTitle">${title}</h2><button class="icon-button" data-action="close-modal" aria-label="Cerrar">${icon('close')}</button></div>${helpPanel(NostosHelp.titles[title])}${body}`;
    if(!$('#modal').open)$('#modal').showModal();
  }
  function closeModal() {
    window.NostosRecording?.cancelDictation();
    if(recognition){recognition.abort();recognition=null;}
    $('#modal').close();
    if(modalFocus?.isConnected)modalFocus.focus();
  }
  function taskEditor(id='',prefill={},voiceWarning='') {
    const t=findTask(id)||{title:'',date:C.today(),time:'',category:'Personal',duration:15,energy:state.settings.energy,notes:'',priority:false,...prefill};
    modal(id?'Editar tarea o cita':'Un nuevo paso',`${voiceWarning?`<div class="notice mb">${e(voiceWarning)}</div>`:''}<form id="taskForm" data-id="${e(id)}">${formField('Qué quieres hacer','title','text',t.title,'required maxlength="500" autofocus')}<div class="grid two form-grid">${formField('Fecha','date','date',t.date,'required')}${formField('Hora (opcional)','time','time',t.time)}</div><div class="grid two form-grid"><label class="field"><span>Categoría</span><select name="category">${options(C.categories,t.category)}</select></label>${formField('Duración estimada (min)','duration','number',t.duration,'required min="1" max="480"')}</div><label class="field"><span>Energía que requiere</span><select name="energy">${options([['1','Baja'],['2','Media'],['3','Alta']],String(t.energy))}</select></label>${!id?`<div class="grid two form-grid"><label class="field"><span>Repetir</span><select name="rule">${options([['none','Una sola vez'],['daily','Cada día'],['weekly','Cada semana'],['biweekly','Cada dos semanas'],['monthly','Cada mes']],t.rule||'none')}</select></label><label class="field"><span>Número de ocurrencias</span><select name="count">${options([['12','12'],['24','24'],['52','52'],['104','104']],String(t.count||12))}</select></label></div><p class="tiny muted">Las series son finitas. La fecha inicial cuenta como primera ocurrencia.</p>`:''}<label class="check-row"><input name="priority" type="checkbox" ${t.priority?'checked':''}><span>Marcar como prioridad</span></label><label class="field mt"><span>Contexto o primer paso</span><textarea name="notes" maxlength="5000">${e(t.notes)}</textarea></label>${id&&t.seriesId?`<label class="field"><span>Alcance de los cambios</span><select name="scope"><option value="one">Solo esta ocurrencia</option><option value="series">Datos comunes de las pendientes de esta serie</option></select></label><p class="tiny muted">En la serie se actualizan título, hora, categoría, duración, energía, prioridad y contexto. Las fechas y las completadas se conservan.</p>`:''}<div class="dialog-actions"><button type="submit">${icon('check')} Guardar en Agenda y Calendario</button>${btn('Cancelar','close-modal','','secondary')}</div></form>`);
  }
  function taskMenu(id) {
    const t=findTask(id);if(!t)return;
    modal('Este paso',`<h3>${e(t.title)}</h3><p class="muted text-small">${dateLabel(t.date)} ${t.time?'· '+t.time:''} · ${t.duration} min</p>${t.notes?`<p class="pre text-small">${e(t.notes)}</p>`:''}<div class="stack">${btn(icon('play')+' Concentrarme en esto','start-focus',id,'')}${btn(icon('edit')+' Editar','task-edit',id,'secondary')}${btn('Mover a mañana','task-tomorrow',id,'secondary')}${btn(icon('bell')+' Calendario con aviso','task-calendar',id,'secondary')}${btn(t.priority?'Quitar prioridad':'Marcar prioridad','task-priority',id,'secondary')}${btn('Eliminar esta ocurrencia','task-delete',id,'danger small')}${t.seriesId?btn('Eliminar pendientes de la serie','series-delete',t.seriesId,'danger small'):''}</div>`);
  }
  // Additive accessibility layer: existing data, tools and visual identity are retained.
  let pendingRecordingDelete=null;
  let calendarDate=C.today(),calendarMonth=C.today().slice(0,7),localLast='',pendingCommand=null,commandParts=[];
  function helpPanel(key,open=false){
    const h=NostosHelp.data[key];if(!h)return '';
    return `<details class="context-help mb" ${open?'open':''}><summary>${icon('help')} Cómo se usa · ${e(h[0])}</summary><div><p>${e(h[1])}</p><ol>${h[2].map(s=>`<li>${e(s)}</li>`).join('')}</ol><p class="notice"><strong>Qué ocurre:</strong> ${e(h[3])}</p>${h[4]?`<p class="text-small">Puedes decir: <strong>«${e(h[4])}»</strong></p>`:''}<div class="row">${btn('Ver vídeo','tutorial',key,'secondary small')}${btn('Escuchar instrucciones','read-help',key,'secondary small')}${btn('Detener voz','stop-speaking','','quiet small')}</div></div></details>`;
  }
  function readHelp(key){const h=NostosHelp.data[key];if(h)speak([h[0],h[1],...h[2],h[3]].join('. '));}
  function tutorial(key){
    const h=NostosHelp.data[key];if(!h)return;
    let d=$('#lessonDialog');if(!d){d=document.createElement('dialog');d.id='lessonDialog';d.setAttribute('aria-label','Vídeo de instrucciones');document.body.append(d);d.addEventListener('close',()=>{d.querySelector('video')?.pause();});}
    if(key==='general'){window.Sitio.guide();return;}
    d.innerHTML=`<div class="dialog-head"><h2>${e(h[0])}</h2><button class="icon-button" data-action="close-tutorial" aria-label="Cerrar vídeo">${icon('close')}</button></div><video class="lesson-video" controls playsinline preload="metadata" src="./lesson-${key}.mp4?v=3.4.0"><track kind="captions" src="./lesson-${key}.vtt?v=3.4.0" srclang="es" label="Español" default></video><p class="tiny muted">Vídeo incluido · voz en castellano y texto visible. Puedes pausar o repetir.</p><details><summary>Leer la transcripción</summary><div><p>${e(h[1])}</p><ol>${h[2].map(x=>`<li>${e(x)}</li>`).join('')}</ol><p>${e(h[3])}</p></div></details>`;
    if(!d.open)d.showModal();d.querySelector('video').play().catch(()=>{});
  }
  function aboutPage(){return heading('ΝΌΣΤΟΣ · CRÉDITOS','Guárdame el sitio','Nóstos 3.4.0 · Edición inspirada en el cortometraje de Alejandro Güeto.')+`<section class="card"><h2>Autor: Alejandro Güeto</h2><p>En colaboración con la asociación Asperger-TEA Sevilla</p><a href="https://aspergersevilla.org/" target="_blank" rel="noopener noreferrer"><img class="association-logo" src="association-logo.png" width="250" height="60" alt="Asperger-TEA Sevilla"></a><p class="muted text-small mt">La colaboración no da acceso a tus notas, agenda ni grabaciones. Tu información se guarda en tu dispositivo.</p><div class="row mt">${navBtn('Privacidad y permisos','privacy','shield','secondary')}${btn('Política completa','legal-document','privacy','secondary')}${btn('Licencias de componentes','legal-document','THIRD_PARTY','quiet')}</div></section>`;}
  function privacyPage(){return heading('TU INFORMACIÓN','Aquí, en tu dispositivo.','El asistente local organiza tus datos sin una API.')+`<div class="stack"><section class="card"><h2>Qué se queda aquí</h2><p>Agenda, calendario, notas, grabaciones, rutinas, registros y preferencias se guardan en el almacenamiento de este dispositivo. El asistente local los consulta aquí. No hay cuenta de Nóstos, analítica ni sincronización automática.</p><p class="notice">No se añade cifrado propio ni contraseña de acceso. Quien pueda abrir tu perfil de navegador o esta app puede ver tus datos. Borrar el almacenamiento o desinstalar puede eliminarlos. Exporta copias.</p></section><section class="card"><h2>Voz sin conexión</h2><p>El dictado privado solicita reconocimiento <strong>en el dispositivo</strong>. Si tu sistema no lo ofrece, se intenta el motor Whisper incluido, también local. Puede tardar más y necesita memoria suficiente. Siempre puedes escribir.</p><p>El canario lee con una voz española instalada en este dispositivo. Los vídeos ya incluyen voz y texto, y no necesitan un motor de voz.</p>${btn('Probar dictado privado','voice','','secondary')}</section><section class="card"><h2>Lo que tú decides enviar</h2><ul><li>Compartir o exportar crea una copia con tus datos; tú eliges dónde guardarla.</li><li>Un enlace o reproductor de YouTube, Audible, Drive u otro servicio conecta con ese proveedor.</li><li>La conversación externa antigua con Groq sigue siendo opcional. Se envía solo el texto de esa conversación al pulsar Enviar a Groq.</li><li>La grabadora y Whisper Tiny procesan el audio aquí. Los resúmenes seleccionan frases de la transcripción. Los audios se exportan por separado desde Grabaciones.</li><li>El micrófono del teclado pertenece al teclado: comprueba sus ajustes de privacidad.</li></ul>${navBtn('Ajustes y copias','settings','settings')} ${btn('Política completa','legal-document','privacy','secondary')}</section></div>`;}
  function calendarPage(){
    const [y,m]=calendarMonth.split('-').map(Number),first=new Date(y,m-1,1,12),start=C.addDays(C.iso(first),-((first.getDay()+6)%7));
    const monthTitle=new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric'}).format(first);
    const cells=Array.from({length:42},(_,i)=>{const d=C.addDays(start,i),items=state.tasks.filter(t=>t.date===d),pendingCount=items.filter(t=>!t.completed).length;return `<button data-action="calendar-day" data-id="${d}" class="calendar-day ${d.slice(0,7)!==calendarMonth?'outside':''} ${d===calendarDate?'selected':''} ${d===C.today()?'is-today':''}" aria-pressed="${d===calendarDate}" aria-label="${e(dateLabel(d))}, ${pendingCount} pendientes, ${items.length-pendingCount} completadas${d===C.today()?', hoy':''}"><strong>${+d.slice(-2)}</strong><span class="day-count">${items.length?(pendingCount?pendingCount+' pend.':'✓'):''}</span></button>`;}).join('');
    const items=sorted(state.tasks.filter(t=>t.date===calendarDate));
    return heading('ΚΑΙΡΌΣ · TU CALENDARIO','Tus días, a la vista.','La misma agenda, ordenada por días y meses.',navBtn('Ver lista de agenda','agenda','agenda'))+`<section class="card"><div class="row between mb"><h2 class="calendar-month" aria-live="polite">${e(monthTitle)}</h2><div class="row gap8">${btn('Anterior','calendar-month','-1','secondary small')}${btn('Hoy','calendar-today','','secondary small')}${btn('Siguiente','calendar-month','1','secondary small')}</div></div><div class="calendar-grid" aria-label="Días del mes">${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(d=>`<div class="weekday">${d}</div>`).join('')}${cells}</div><p class="tiny muted mt">Toca un día para ver sus entradas debajo. «pend.» significa pendientes. El borde señala hoy; el fondo señala el día elegido.</p></section><section class="card mt" id="calendarDayDetail"><div class="row between mb"><h2>${e(dateLabel(calendarDate))}</h2>${btn('Añadir en este día','calendar-add',calendarDate,'secondary small')}</div>${items.length?items.map(taskRow).join(''):empty('Sin entradas este día','Puedes dejarlo libre o añadir una tarea.','agenda')}</section>`;
  }
  function organizeForm(compact=false){return `<form id="organizeForm"><label for="organizeText">¿Qué quieres hacer?</label><textarea id="organizeText" name="text" required maxlength="3000" placeholder="Mañana tengo reunión con la asociación a las seis de la tarde">${e(localLast)}</textarea><div class="row mt">${btn(icon('voice')+' Dictar','dictate','organizeText','secondary')}<button type="submit">Entender mi petición ${icon('arrow')}</button></div></form><p class="tiny muted mt">Se interpreta en este dispositivo. Revisarás la propuesta antes de guardar.</p>${!compact?`<div class="segments mt">${[['Mañana tengo reunión a las seis de la tarde','Una cita'],['Guarda una nota: preparar una lectura','Una nota'],['Qué tengo mañana','Ver mi día'],['Quiero concentrarme diez minutos','Temporizador'],['Canario, avísame dentro de diez minutos','Una alarma'],['Necesito espacio','Pedir espacio']].map(([s,l])=>btn(l,'local-example',s,'small')).join('')}</div>`:''}`;}
  function sayStatus(text){if(state.settings.owlSpeech)speak(text);}
  function askDestination(text){
    pendingCommand={text};sayStatus('Puedo ayudarte. Elige dónde quieres ponerlo.');
    modal('¿Dónde quieres ponerlo?',`<p class="pre">${e(text)}</p><p>Conservamos tu texto. Elige una opción para revisarlo:</p><div class="stack">${btn('Tarea o cita → Agenda y Calendario','interpret-as','task','secondary')}${btn('Nota o idea → Captura','interpret-as','note','secondary')}${btn('Alarma → Avisos','interpret-as','alarm','secondary')}${btn('Temporizador → Foco','interpret-as','timer','secondary')}${btn('Ver todas las funciones','local-functions','','quiet')}</div>`);
  }
  function presentCommand(command){
    if(command.type==='unknown'){askDestination(command.text);return;}
    if(command.type==='batch'){
      commandParts=command.parts;modal('Varias peticiones',`<p>Las revisaremos una a una. No se guarda nada todavía.</p><ol>${command.parts.map(x=>`<li>${e(x)}</li>`).join('')}</ol>${command.overflow?'<p class="notice">Solo se han tomado las primeras diez. Envía después las demás.</p>':''}${btn('Revisar la primera','next-command','','')}`);return;
    }
    if(command.ambiguous&&command.time){
      pendingCommand={command};const hour=+command.time.slice(0,2),minute=command.time.slice(3),am=(hour===12?'00':String(hour).padStart(2,'0'))+':'+minute,pm=String(hour===12?12:hour+12).padStart(2,'0')+':'+minute;
      sayStatus('Necesito saber si es por la mañana o por la tarde.');modal('¿Qué hora quieres?',`<p>He entendido una hora que puede ser de mañana o de tarde. Elige una:</p><div class="stack">${btn(am+' · Mañana / madrugada','resolve-hour',am,'secondary')}${btn(pm+' · Tarde / noche','resolve-hour',pm,'secondary')}</div>`);return;
    }
    if(command.type==='navigate'){closeModal();navigate(command.view);sayStatus('He abierto '+names[command.view]+'.');return;}
    if(command.type==='tool'){openTool(command.tool);sayStatus('Herramienta abierta. Puedes consultar sus instrucciones.');return;}
    if(command.type==='list'){
      if(!command.date){modal('Elige qué día consultar',`<form id="queryDayForm">${formField('Fecha','date','date',C.today(),'required')}<button>Ver entradas</button></form>`);return;}
      closeModal();calendarDate=command.date;calendarMonth=command.date.slice(0,7);navigate('calendar');const items=sorted(state.tasks.filter(t=>t.date===command.date&&!t.completed));sayStatus(items.length?`Tienes ${items.length} entradas. `+items.slice(0,5).map(t=>`${t.time||'Sin hora'}: ${t.title}`).join('. '):'No tienes entradas pendientes ese día.');return;
    }
    if(command.type==='task'){sayStatus('Propuesta preparada para Agenda y Calendario. Revisa los datos y pulsa Guardar.');taskEditor('',command, ['Destino: Agenda y Calendario. No se ha guardado todavía.',!command.explicitDate?'Fecha propuesta: hoy. Puedes cambiarla.':'',...(command.warnings||[])].filter(Boolean).join(' '));return;}
    if(command.type==='alarm'){alarmDialog(command);sayStatus('Revisa la fecha y hora de la alarma antes de activarla.');return;}
    if(command.type==='timer'){
      modal('Preparar temporizador',`<form id="localTimerForm">${formField('Minutos (entre 1 y 180)','minutes','number',command.minutes||'','required min="1" max="180" step="1"')}<p>Destino: Foco. Empezará al confirmar.</p><div class="dialog-actions"><button>Empezar temporizador</button>${btn('Cancelar','close-modal','','secondary')}</div></form>`);return;
    }
    if(command.type==='note'){
      modal('Revisar nota',`<form id="voiceNoteForm"><label class="field"><span>Destino dentro de Captura</span><select name="kind">${options([['idea','Idea'],['context','Miga de pan'],['audio','Nota de escucha']],command.kind||'idea')}</select></label><label for="voiceNote">Texto entendido</label><textarea name="text" id="voiceNote" required maxlength="20000">${e(command.text)}</textarea><div class="dialog-actions"><button>Guardar nota</button>${btn('Cancelar','close-modal','','secondary')}</div></form>`);sayStatus('La nota está preparada. Revísala y pulsa Guardar nota.');return;
    }
    if(command.type==='manage'){
      pendingCommand={command};const found=NostosAssistant.matches(state.tasks.filter(t=>!t.completed),command.query);
      modal('Elige la entrada',`<p>Quieres <strong>${{move:'mover',delete:'eliminar',complete:'completar'}[command.operation]}</strong>: ${e(command.query)}.</p>${found.length?`<p>Selecciona la entrada exacta. Verás una revisión antes de cambiarla.</p><div class="stack">${found.slice(0,30).map(t=>btn(`${e(t.title)} · ${e(dateLabel(t.date))}${t.time?' · '+t.time:''}`,'manage-choice',t.id,'secondary')).join('')}</div>`:'<p>No encuentro una entrada pendiente con ese nombre. Puedes consultar la agenda o volver a escribirlo.</p>'+navBtn('Ver agenda','agenda','agenda')+btn('Corregir mi petición','voice-retry',localLast,'secondary')}`);return;
    }
    if(command.type==='cancel-alarm'){modal('Cancelar la alarma',state.alarm?`<p>Se cancelará: ${e(state.alarm.title)}.</p>${btn('Sí, cancelar','alarm-cancel','','danger')}${btn('Conservar','close-modal','','secondary')}`:'<p>No hay una alarma activa.</p>');return;}
    if(command.type==='timer-control'){
      if(!state.timer){toast('No hay un temporizador preparado.');return;}
      if(command.operation==='pause'&&state.timer.endAt||command.operation==='resume'&&!state.timer.endAt&&!state.timer.finished)actions['timer-toggle']();
      else toast(command.operation==='pause'?'El temporizador ya está en pausa.':'El temporizador ya está en marcha o ha terminado.');return;
    }
    if(command.type==='silence'){silence();return;}
  }
  function manageChoice(id){
    const t=findTask(id),cmd=pendingCommand?.command;if(!t||!cmd)return;
    if(cmd.operation==='move'){taskEditor(id,{},{...cmd}.warnings?.join(' ')||'Cambia solo esta entrada. Revisa la nueva fecha y hora.');const f=$('#taskForm');f.elements.date.value=cmd.explicitDate?cmd.date:'';if(cmd.time)f.elements.time.value=cmd.time;return;}
    pendingCommand={...pendingCommand,id};modal('Confirmar cambio',`<p>${cmd.operation==='delete'?'Eliminar':'Marcar como completada'}: <strong>${e(t.title)}</strong> · ${e(dateLabel(t.date))}.</p><p>Se cambiará solo esta ocurrencia. Podrás usar Deshacer.</p><div class="dialog-actions">${btn(cmd.operation==='delete'?'Eliminar esta entrada':'Marcar completada','manage-confirm','',cmd.operation==='delete'?'danger':'')}${btn('Cancelar','close-modal','','secondary')}</div>`);
  }

  function voiceDialog() {
    modal('Organizar con el canario',organizeForm(true));
  }
  function handleVoice(text) {
    localLast=String(text).trim();
    const request=localLast.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¡!¿?.,]/g,'').trim();
    if(/^(?:canario )?(?:quiero ver|ver|ponme|pon|abre|reproduce) (?:al canario en el corto|la escena del canario)$/.test(request)){
      closeModal(); window.Sitio.show(27.8); return;
    }
    if(/^(?:(?:el )?(?:canario|atenea) )?(?:(?:quiero ver|ver|ponme|pon|abre|reproduce|reanuda|continua) )?(?:(?:el )?(?:corto|cortometraje)(?: guardame (?:el|un) sitio)?|guardame (?:el|un) sitio|la pelicula)$/.test(request)){
      closeModal(); window.Sitio.show(); return;
    }
    if(/^(?:(?:el )?(?:canario|atenea) )?(?:necesito una pausa|necesito espacio|quiero pedir espacio|pedir espacio|pedir compania|abre las frases|no llames al timbre)$/.test(request)){
      frases(request.includes('timbre')?1:request.includes('compania')?2:0);return;
    }
    presentCommand(NostosAssistant.parse(localLast));
  }
  async function dictate(target) {
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){return NostosRecording.dictate(target);}
    if(recognition){recognition.stop();return;}
    const instance=new SR();
    if(!window.NostosAndroid) {
      if(!('processLocally' in instance))return NostosRecording.dictate(target);
      instance.processLocally=true;
      if(typeof SR.available==='function'){
        try{const status=await SR.available({langs:['es-ES'],processLocally:true});if(status!=='available'){return NostosRecording.dictate(target);}}
        catch{return NostosRecording.dictate(target);}
      }
    }
    recognition=instance;speechTarget=target;
    instance.lang='es-ES';instance.interimResults=false;instance.continuous=false;
    toast('Escuchando… Pulsa Dictar otra vez para detener.');
    instance.onresult=event=>{
      const transcript=event.results[0][0].transcript;
      const input=document.getElementById(target);
      if(input){input.value=(input.value.trim()?input.value.trim()+' ':'')+transcript;input.focus();}
      toast('Dictado añadido. Revísalo antes de guardar.');
    };
    instance.onerror=event=>{if(event.error==='local-unavailable'||event.error==='language-not-supported'){recognition=null;NostosRecording.dictate(target);return;}toast(event.error==='not-allowed'?'No se ha concedido permiso al micrófono. Puedes escribir.':event.error==='no-speech'?'No he recibido voz. Puedes intentarlo de nuevo.':'No se pudo completar el dictado. Puedes escribir.');};
    instance.onend=()=>{recognition=null;speechTarget=null;};
    try{instance.start();}catch{recognition=null;toast('No se pudo iniciar el dictado.');}
  }
  function speak(text) {
    if(!window.speechSynthesis){toast('La lectura de voz no está disponible.');return;}
    speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='es-ES';
    const voices=speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang==='es-ES'&&v.localService)||voices.find(v=>v.lang.startsWith('es')&&v.localService)||null;if(!u.voice){toast('Instala una voz española sin conexión en tu dispositivo. Los vídeos ya incluyen voz.');return;}u.rate=.95;speechSynthesis.speak(u);
  }
  async function copy(text) {
    try {await navigator.clipboard.writeText(text);toast('Copiado.');}
    catch {modal('Copia el texto',`<label for="copyText">Selecciona y copia</label><textarea id="copyText" readonly>${e(text)}</textarea>`);$('#copyText').select();}
  }
  function download(name,content,type='application/json') {
    const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function backup() {
    state.lastBackup=new Date().toISOString();persist();
    download('Nostos_copia_'+C.today()+'.json',JSON.stringify(state,null,2));toast('Copia preparada para descargar. Comprueba que se haya guardado.');
  }
  async function shareBackup() {
    const file=new File([JSON.stringify(state,null,2)],'Nostos_copia_'+C.today()+'.json',{type:'application/json'});
    if(navigator.canShare?.({files:[file]})) {
      try{await navigator.share({files:[file],title:'Copia de Nóstos'});state.lastBackup=new Date().toISOString();persist();toast('Copia compartida.');}
      catch(err){if(err.name!=='AbortError'){backup();}}
    }else{backup();toast('Copia descargada. Puedes subir ese archivo a Drive.');}
  }
  function exportCalendar(tasks, leadMinutes=10) {
    if(!tasks.length){toast('No hay citas para exportar.');return;}
    download('Nostos_agenda.ics',C.calendar(tasks,leadMinutes),'text/calendar;charset=utf-8');
    toast('Calendario preparado. Impórtalo y comprueba sus avisos.');
  }
  function remaining(){return state.timer?Math.max(0,state.timer.endAt?state.timer.endAt-Date.now():state.timer.remaining):600000;}
  function timeString(ms){const s=Math.ceil(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
  function updateTimer() {
    const t=state.timer,left=remaining();
    if($('#timerDisplay'))$('#timerDisplay').textContent=timeString(left);
    if($('#timerCircle'))$('#timerCircle').style.setProperty('--progress',t?`${Math.max(0,Math.min(100,(1-left/t.total)*100))}%`:'0%');
    if($('#timerLabel'))$('#timerLabel').textContent=t?.finished?'Sesión terminada':t?.endAt?'Solo este momento':t?'En pausa':'A tu ritmo';
    const show=t&&current!=='focus'&&!t.finished;
    $('#miniTimer').hidden=!show;
    document.body.classList.toggle('has-mini-timer',Boolean(show));
    if(show)$('#miniTimer').innerHTML=navBtn(timeString(left)+(t.endAt?' · En foco':' · Pausado'),'focus','focus','small');
    if(t?.endAt&&left<=0&&!timerAnnounced){timerAnnounced=true;t.endAt=null;t.remaining=0;t.finished=true;persist();if(current==='focus')render();signal('Tu sesión ha terminado. Puedes descansar, continuar o guardar dónde te quedas.');}
    if(state.alarm&&Date.now()>=state.alarm.at){const title=state.alarm.title;state.alarm=null;persist();signal(title);}
  }
  function startTimer(minutes,title='Un pequeño comienzo',taskId='') {
    stopSound();timerAnnounced=false;state.timer={remaining:minutes*60000,total:minutes*60000,endAt:Date.now()+minutes*60000,title,taskId,finished:false};persist();initAudio();closeModal();navigate('focus');
  }
  function requestTimer(minutes,title,taskId) {
    if(state.timer?.endAt){modal('Hay una sesión en marcha',`<p>¿Sustituir «${e(state.timer.title)}» por una sesión de ${minutes} minutos?</p><div class="dialog-actions">${btn('Sustituir sesión','replace-timer',JSON.stringify({minutes,title,taskId}),'')}${btn('Conservar sesión','close-modal','','secondary')}</div>`);}
    else startTimer(minutes,title,taskId);
  }
  function initAudio() {try{audioContext ||= new (window.AudioContext||window.webkitAudioContext)();if(audioContext.state==='suspended')audioContext.resume();}catch{}}
  function stopSound() {if(soundNode){try{soundNode.stop();soundNode.disconnect();}catch{}}soundNode=null;soundGain=null;}
  function silence() {stopSound();window.speechSynthesis?.cancel();document.querySelectorAll('audio,video').forEach(a=>a.pause());document.querySelectorAll('iframe').forEach(f=>f.remove());toast('Sonidos de Nóstos detenidos.');}
  function signal(title) {
    if(state.settings.haptics)navigator.vibrate?.([100,80,100]);
    if(state.settings.sound){initAudio();if(audioContext){const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();oscillator.type='sine';oscillator.frequency.value=528;gain.gain.setValueAtTime(0,audioContext.currentTime);gain.gain.linearRampToValueAtTime(.035,audioContext.currentTime+.1);gain.gain.linearRampToValueAtTime(0,audioContext.currentTime+.7);oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start();oscillator.stop(audioContext.currentTime+.8);}}
    if('Notification'in window&&Notification.permission==='granted'&&document.hidden){try{new Notification('Nóstos',{body:title,icon:'./icon-192.png',tag:'nostos-timer'});}catch{}}
    modal('Un momento para volver',`<div class="center"><div class="eyebrow">ΝΌΣΤΟΣ</div><h3>${e(title)}</h3><p class="muted">Mira a tu alrededor. El siguiente paso lo eliges tú.</p><div class="dialog-actions">${btn('Entendido','close-modal','','')}${btn('Dos minutos de transición','transition','','secondary')}</div></div>`);
  }
  function alarmDialog(prefill={}) {
    const now=new Date(Date.now()+10*60000),date=prefill.date!==undefined?prefill.date:C.iso(now),time=prefill.time!==undefined?prefill.time:String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
    modal('Alarma y recordatorio',`<form id="alarmForm">${prefill.ambiguous?'<div class="notice mb">Revisa la hora: no has indicado mañana o tarde.</div>':''}${formField('Qué quieres recordar','title','text',prefill.title||'Volver al siguiente paso','required maxlength="300"')}<div class="grid two form-grid">${formField('Fecha','date','date',date,'required')}${formField('Hora','time','time',time,'required')}</div><div class="notice">El aviso local necesita que Nóstos pueda seguir ejecutándose. Para pantalla bloqueada, exporta al calendario. Solo puede haber una alarma local activa.</div><div class="dialog-actions"><button type="submit" name="mode" value="local">${state.alarm?'Sustituir alarma local':'Activar aviso local'}</button><button type="submit" class="secondary" name="mode" value="calendar">Calendario con aviso</button></div></form>${state.alarm?`<div class="mt notice">Activa: ${e(state.alarm.title)} · ${new Date(state.alarm.at).toLocaleString('es-ES')}${btn('Cancelar alarma','alarm-cancel','','quiet small')}</div>`:''}`);
  }
  function microstep(text) {
    const s=text.toLowerCase();
    if(/examen|evalu|correg/.test(s))return 'Coloca delante de ti un solo ejercicio y lee únicamente su primera respuesta.';
    if(/correo|mensaje|responder/.test(s))return 'Abre un borrador en blanco y escribe solo el saludo.';
    if(/programa|código|codigo|html/.test(s))return 'Abre el archivo y sitúa el cursor en el punto donde te quedaste.';
    if(/limpi|ordenar|casa/.test(s))return 'Elige un solo objeto y déjalo en su lugar.';
    if(/llamar|teléfono|telefono|cita/.test(s))return 'Busca el contacto y deja su número delante de ti, sin llamar todavía.';
    if(/salir|caminar|paseo/.test(s))return 'Acerca el calzado que vas a utilizar.';
    return 'Acerca o abre una sola cosa que necesites para «'+text.slice(0,100)+'». Puedes parar ahí.';
  }
  const defaultShields=['Gracias por contar conmigo. Ahora mismo no puedo asumir otra tarea.','He recibido tu mensaje. Lo revisaré dentro de mi horario de trabajo.','¿Puedes enviarme por escrito qué necesitas y para cuándo?','Necesito unos minutos para pensar antes de responder.'];
  const groundSteps=['Observa cinco cosas que puedas ver.','Nota cuatro cosas que puedas tocar sin incomodidad.','Identifica tres sonidos, si te resulta cómodo.','Percibe dos olores, o piensa en dos que te gusten.','Nota un sabor, o recuerda uno agradable.','Has llegado al final. Puedes quedarte aquí un momento.'];
  function openTool(id) {
    if(id==='transition'){requestTimer(2,'Puente de transición','');return;}
    if(id==='alarm'){alarmDialog();return;}
    if(id==='refuge'){silence();closeModal();$('#refuge').hidden=false;$('#refuge button').focus();return;}
    if(id==='breadcrumb'){noteDialog('context');return;}
    if(id==='micropaso')modal('Desbloqueador de inicio',`<form id="microForm"><label for="microInput">¿Qué te cuesta empezar?</label><div class="input-row"><textarea id="microInput" name="text" required maxlength="1000" placeholder="Me abruma corregir los exámenes…"></textarea>${btn(icon('voice'),'dictate','microInput','icon-button')}</div><button type="submit" class="mt">Dame un primer paso</button></form><div id="microResult" class="mt"></div><p class="tiny muted mt">Sugerencia local basada en el tipo de tarea. Puedes cambiarla.</p>`);
    if(id==='oracle')modal('Oráculo de decisiones',`<p class="muted text-small">Para pequeñas decisiones cotidianas. El azar no pondera consecuencias.</p><form id="oracleForm"><label for="oracleText">Una opción por línea</label><textarea id="oracleText" name="text" required placeholder="Revisar una actividad\nPreparar una lectura\nOrdenar la mesa"></textarea><button class="mt">Elegir una opción</button></form><div id="oracleResult" class="notice mt" hidden></div>`);
    if(id==='break')modal('Rompe-bucles tranquilo',`<div class="eyebrow">PAUSA · SIN DESTELLOS</div><h3>No hace falta un sobresalto.</h3><div class="steps"><div><p>Aparta las manos del teclado o deja el móvil sobre una superficie.</p></div><div><p>Mira un punto alejado, si te resulta cómodo.</p></div><div><p>Elige: parar, continuar o guardar el punto donde estás.</p></div></div><div class="dialog-actions">${btn('Guardar contexto','breadcrumb','','')}${btn('Pausa de 2 minutos','transition','','secondary')}${btn('Volver','close-modal','','quiet')}</div>`);
    if(id==='hermit')modal('Modo ermitaño',`<p class="muted">Nóstos no puede cambiar No molestar por ti.</p><div class="steps"><div><p>Abre los ajustes rápidos de Android y activa No molestar si lo deseas.</p></div><div><p>Comprueba qué personas o alarmas quieres permitir.</p></div><div><p>Elige cuándo volverás y deja una miga de pan.</p></div></div><div class="dialog-actions">${btn('Copiar respuesta de ausencia','copy', 'Estoy en un periodo de trabajo o descanso sin interrupciones. Responderé cuando vuelva a estar disponible. Gracias.','secondary')}${btn('Guardar contexto','breadcrumb','','secondary')}</div>`);
    if(id==='shields')modal('Escudos profesionales',`<div class="stack">${[...defaultShields,...state.shields].map((s,i)=>`<div class="notice"><p>${e(s)}</p><div class="row">${btn('Copiar','copy',s,'quiet small')}${i>=defaultShields.length?btn('Eliminar','shield-delete',String(i-defaultShields.length),'quiet small'):''}</div></div>`).join('')}</div><form id="shieldForm" class="mt"><label for="shieldText">Un límite en tus palabras</label><textarea id="shieldText" name="text" required maxlength="2000"></textarea><button class="mt">Guardar escudo</button></form>`);
    if(id==='ground'){groundStep=0;renderGround();}
    if(id==='body')modal('Escáner interoceptivo',`<p class="muted text-small">Marca lo que has atendido. Puedes saltar cualquier punto.</p>${['Comprobar si necesito agua','Notar si tengo hambre','Comprobar si necesito ir al baño','Notar mandíbula, hombros y postura','Ajustar temperatura, luz o ruido'].map(t=>`<label class="check-row"><input type="checkbox"><span>${t}</span></label>`).join('')}<p class="tiny muted mt">Esta lista se reinicia al cerrarla.</p>${btn('Terminar','close-modal','','secondary mt')}`);
    if(id==='reward')modal('Menú de descanso',`<p class="muted">Escoge algo que te resulte agradable y accesible.</p><div class="segments">${[['low','Energía baja'],['mid','Energía media'],['high','Quiero moverme']].map(([k,l])=>btn(l,'reward',k,'small')).join('')}</div><div id="rewardResult" class="notice mt">No necesitas ganarte un descanso.</div>`);
    if(id==='shred')modal('Trituradora mental',`<p class="muted text-small">Escribe lo que quieres dejar aquí por un momento. Este campo no se guarda.</p><label for="shredText">Lo que ocupa espacio</label><textarea id="shredText" maxlength="10000"></textarea><div class="dialog-actions">${btn('Vaciar este campo','shred','','secondary')}${btn('Leer en voz alta','read-field','shredText','quiet')}${btn('Dictar','dictate','shredText','quiet')}</div><p class="tiny muted mt">Vaciar el campo no elimina recuerdos ni sustituye ayuda profesional.</p>`);
    if(id==='sound')modal('Un fondo que tú eliges',`<p class="muted text-small">Empieza con volumen bajo. Si molesta, para. El tono de 432 Hz es una opción sonora, sin efectos especiales atribuidos.</p><label class="field"><span>Sonido</span><select id="soundType"><option value="brown">Ruido suave grave</option><option value="432">Tono · 432 Hz</option><option value="220">Tono grave · 220 Hz</option></select></label><label class="field"><span>Volumen · bajo por defecto</span><input id="soundVolume" type="range" min="0" max="15" value="3"></label><div class="dialog-actions">${btn('Reproducir','sound-start','','')}${btn('Detener','sound-stop','','secondary')}</div><p class="tiny muted mt">El sonido puede continuar al cerrar este panel. Calma → Detener sonidos lo apaga.</p>`);
    if(id==='email')emailDialog();
  }
  function renderGround(){modal('Ancla al presente',`<div class="eyebrow">PASO ${Math.min(groundStep+1,6)} DE 6</div><h3 style="font-size:1.3rem">${groundSteps[groundStep]}</h3><p class="muted">Puedes saltar este sentido o detenerte.</p><div class="dialog-actions">${groundStep<5?btn('Siguiente / saltar','ground-next','',''):btn('Terminar','close-modal','','')}${btn('Reiniciar','ground-reset','','secondary')}</div>`);}
  function noteDialog(kind='idea',id='') {
    const n=state.notes.find(n=>n.id===id);
    modal(kind==='context'?'Deja una miga de pan':'Editar nota',`<form id="noteForm" data-id="${e(id)}" data-kind="${kind}"><label for="editNote">${kind==='context'?'Dónde estabas y cuál será el siguiente gesto':'Tu nota'}</label><textarea id="editNote" name="text" required maxlength="200000" style="min-height:180px" placeholder="Estaba en… El siguiente paso es…">${e(n?.text||'')}</textarea><div class="dialog-actions"><button>Guardar</button>${btn('Dictar','dictate','editNote','secondary')}</div></form>`);
  }
  function emailDialog() {
    modal('Preparar un correo',`<form id="emailForm"><label class="field"><span>Plantilla</span><select id="emailTemplate"><option value="blank">En blanco</option><option value="families">Evolución académica (familias)</option><option value="adult">Seguimiento (alumnado adulto)</option><option value="materials">Materiales de clase</option><option value="limit">Acuse de recibo y límites</option></select></label>${formField('Asunto','subject','text','','maxlength="300"')}<label for="emailBody">Mensaje</label><textarea name="body" id="emailBody" maxlength="10000" style="min-height:200px"></textarea><div class="dialog-actions"><button type="submit" name="provider" value="gmail">Borrador en Gmail</button><button type="submit" name="provider" value="outlook" class="secondary">Borrador en Outlook</button>${btn('Dictar','dictate','emailBody','secondary')}</div><p class="tiny muted mt">Se abre un borrador. Tú eliges destinatario, revisas y envías desde el servicio.</p></form>`);
  }
  function routineEditor(id='') {
    const r=state.routines.find(x=>x.id===id);
    modal(id?'Editar ritual':'Crear un ritual',`<form id="routineForm" data-id="${e(id)}">${formField('Nombre','title','text',r?.title||'','required maxlength="100"')}<label for="routineSteps">Un paso por línea (hasta 30)</label><textarea id="routineSteps" name="steps" required maxlength="9000">${e(r?.steps.join('\n')||'')}</textarea><button class="mt">Guardar ritual</button></form>`);
  }
  function mediaEditor(id='') {
    const m=state.media.find(x=>x.id===id);
    modal(id?'Editar enlace':'Guardar para escuchar',`<form id="mediaForm" data-id="${e(id)}">${formField('Título','title','text',m?.title||'','required maxlength="300"')}${formField('Enlace completo','url','url',m?.url||'','required maxlength="2000" placeholder="https://…"')}${formField('Punto de escucha (opcional)','position','text',m?.position||'','maxlength="100"')}<label class="field"><span>Notas</span><textarea name="notes" maxlength="5000">${e(m?.notes||'')}</textarea></label><button>Guardar enlace</button></form>`);
  }
  function playMedia(id) {
    const m=state.media.find(x=>x.id===id);if(!m)return;
    const yt=C.youtube(m.url),iv=C.ivoox(m.url);
    if(!yt&&!iv){toast('Este enlace se abre en su servicio.');return;}
    $('#playerArea').innerHTML=`<h3>${e(m.title)}</h3><iframe class="embed" title="${e(m.title)}" src="${yt?'https://www.youtube-nocookie.com/embed/'+yt+'?playsinline=1':'https://www.ivoox.com/player_ej_'+iv+'_4_1_1.html'}" allow="encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><p class="tiny muted mt">Si el servicio impide la inserción, usa Abrir.</p>${external(m.url,'Abrir en su servicio')}`;
    $('#playerArea').scrollIntoView({behavior:'auto',block:'center'});
  }
  function aiConfig() {
    modal('Groq: conexión opcional',`<form id="aiConfigForm"><label class="field"><span>Tu clave API (solo en memoria)</span><input type="password" name="key" autocomplete="off" value="${e(aiKey)}" placeholder="gsk_…"></label>${formField('Modelo','model','text',state.settings.model,'required maxlength="120"')}<div class="row">${btn('Consultar modelos disponibles','load-models','','secondary small')}${btn('Olvidar clave','forget-key','','quiet small')}</div><select id="availableModels" class="mt" hidden aria-label="Modelos de tu cuenta"></select><p class="tiny muted mt">Con tu clave, la consulta de modelos y los mensajes se envían directamente a api.groq.com. Comprueba los costes y límites de tu cuenta.</p><div class="dialog-actions"><button>Usar en esta sesión</button>${btn('Cancelar','close-modal','','secondary')}</div></form>`);
  }
  async function sendAI(text) {
    if(aiBusy)return;
    if(!aiKey){toast('Configura una clave o utiliza el desbloqueador local.');aiConfig();return;}
    chat.push({role:'user',content:text});aiBusy=true;abortAI=new AbortController();render();
    const timeout=setTimeout(()=>abortAI?.abort(),45000);
    try {
      const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+aiKey},signal:abortAI.signal,body:JSON.stringify({model:state.settings.model,messages:[{role:'system',content:'Eres el canario de Nóstos. Ayudas a personas que estudian o trabajan, incluidas las que enseñan Latín y Griego de España a organizar trabajo y empezar con pasos concretos. Responde en castellano de España, con claridad y brevedad. No diagnostiques, no des por hechos estados emocionales y no atribuyas rasgos universales a AuDHD. No prometas ejercicios imposibles de resolver con IA. Si pide un primer paso, da solo una acción física sencilla. No afirmes haber guardado tareas, activado alarmas o conectado servicios: no tienes herramientas.'},...chat.slice(-12).map(m=>({role:m.role,content:m.content}))],temperature:.4,max_completion_tokens:1300})});
      const data=await response.json();if(!response.ok)throw new Error(response.status===401?'La clave no es válida.':response.status===429?'Se ha alcanzado un límite de uso. Inténtalo más tarde.':`Groq ha rechazado la solicitud (${response.status}). Revisa el modelo y tu cuenta.`);
      const reply=data.choices?.[0]?.message?.content;if(typeof reply!=='string')throw new Error('La respuesta no contenía texto.');chat.push({role:'assistant',content:reply});
    } catch(err){chat.push({role:'assistant',content:err.name==='AbortError'?'La petición se ha detenido o ha tardado demasiado. Puedes volver a intentarlo.':err.message==='Failed to fetch'?'No se pudo conectar con Groq. Comprueba conexión y permisos del navegador.':err.message});}
    finally{clearTimeout(timeout);aiBusy=false;abortAI=null;if(current==='assistant'){render();$('#chatBox').scrollTop=$('#chatBox').scrollHeight;}}
  }
  function oldData() {
    const read=k=>{try{return JSON.parse(localStorage.getItem('nexus_'+k)||'[]');}catch{return [];}};
    const raw={};for(const k of ['agenda','ram','migas','audiobooks','escudos','audioHistory'])raw[k]=read(k);
    raw.socialBattery=localStorage.getItem('nexus_socialBattery');return raw;
  }
  function importLegacy(raw) {
    const list=v=>Array.isArray(v)?v:[];
    const tasks=list(raw.agenda||raw.nexus_agenda).map(t=>C.task({...t,title:t.text,category:C.categories.find(c=>(t.tag||'').includes(c))||'Personal'})).filter(Boolean);
    const notes=[];
    for(const [k,kind] of [['ram','idea'],['migas','context'],['audiobooks','audio']])for(const n of list(raw[k]||raw['nexus_'+k])){const text=typeof n==='string'?n:n?.text;if(text)notes.push({id:C.id(),text:String(text).slice(0,200000),kind,created:new Date().toISOString()});}
    const media=list(raw.audioHistory||raw.nexus_audioHistory).filter(x=>C.safeURL(x.url)).map(x=>({id:C.id(),title:x.label||x.tipo||'Enlace importado',url:C.safeURL(x.url),position:'',notes:''}));
    const shields=list(raw.escudos||raw.nexus_escudos).filter(x=>typeof x==='string');
    if(!tasks.length&&!notes.length&&!media.length&&!shields.length){modal('No hay datos antiguos accesibles',`<p class="muted">Este navegador no ve datos de Nexus bajo la dirección actual. El almacenamiento de otra web o archivo no se puede leer desde aquí.</p><p class="text-small">Abre tu versión anterior en el ordenador y utiliza las instrucciones de migración del paquete. Después importa su JSON en Ajustes.</p>${btn('Entendido','close-modal','','secondary')}`);return;}
    importDraft={legacy:true,tasks,notes,media,shields};
    modal('Recuperar Nexus',`<p>He encontrado <strong>${tasks.length} citas</strong>, <strong>${notes.length} notas</strong> y <strong>${media.length} enlaces</strong>.</p><p class="muted text-small">Se añadirán a tus datos. Las claves API antiguas no se importan.</p><div class="dialog-actions">${btn('Importar y conservar lo actual','confirm-legacy','','')}${btn('Cancelar','close-modal','','secondary')}</div>`);
  }
  function c1Review(text) {
    const found=C.candidates(text);importDraft={c1:text};
    modal('Revisar la importación',`<p class="muted text-small">La transcripción quedará como nota C1. Solo se crean las acciones que marques. Revisa su redacción y fecha.</p><form id="c1ConfirmForm">${formField('Fecha para las acciones seleccionadas','date','date',C.today(),'required')}${found.length?found.map((t,i)=>`<div class="input-row mb"><input type="checkbox" name="pick" value="${i}" aria-label="Importar acción ${i+1}"><input name="action${i}" value="${e(t)}" maxlength="500" aria-label="Acción ${i+1}"></div>`).join(''):'<div class="notice">No se han encontrado líneas de acciones explícitas. Puedes escribirlas debajo.</div>'}<label class="field mt"><span>Otras acciones (una por línea, opcional)</span><textarea name="extra" maxlength="10000"></textarea></label><button type="submit">Guardar nota y acciones elegidas</button></form>`);
  }
  function install() {
    if(installPrompt){installPrompt.prompt();installPrompt.userChoice.finally(()=>{installPrompt=null;});return;}
    modal('Nóstos en tu pantalla de inicio',`<div class="steps"><div><p>Abre la dirección de Nóstos en <strong>Chrome para Android</strong> e inicia sesión si se solicita.</p></div><div><p>Abre el menú ⋮ y elige <strong>Instalar aplicación</strong> o <strong>Instalar y crear acceso directo</strong>.</p></div><div><p>Confirma el nombre. Nóstos aparecerá en tu pantalla de inicio.</p></div></div><div class="notice mt">Si solo aparece «Añadir a la pantalla de inicio», crea ese acceso. La opción exacta depende del navegador. En iPhone, abre esta web en Safari → Compartir → Añadir a la pantalla de inicio. El paquete web descargado necesita alojamiento.</div>${btn('Entendido','close-modal','','secondary mt')}`);
  }
  const mensajes=[
    ['Una pausa','Necesito unos minutos a solas. Cuando pueda volver, te aviso.'],
    ['Sin timbre','Me apetece verte. Cuando llegues, escríbeme en vez de llamar al timbre, por favor.'],
    ['Compañía','¿Me guardas un sitio? Me gustaría estar contigo, aunque hoy hable poco.'],
    ['De camino','Ya voy de camino. Te escribo al llegar.'],
    ['Por escrito','Me ayuda leer las cosas con calma. ¿Puedes escribirme una pregunta cada vez?'],
    ['Cambiar de plan','Hoy necesito descansar. ¿Buscamos otro momento para vernos?']
  ];
  function frases(i=0){
    modal('Pedir espacio o compañía',`<img class="scene-art decorative" src="./cine/cocina.webp" alt=""><p>Elige una frase y cambia lo que quieras. Solo tú decides si la envías.</p>
    <label class="field">¿Qué necesitas?<select id="fraseTipo">${mensajes.map(([label],k)=>`<option value="${k}" ${k===i?'selected':''}>${label}</option>`).join('')}</select></label>
    <label class="field">Tu mensaje<textarea id="fraseTexto">${e(mensajes[i][1])}</textarea></label>
    <div class="row">${btn('Copiar mensaje','copiar-frase','','')}${btn('Leer en voz alta','read-field','fraseTexto','secondary')}${btn('Detener voz','stop-speaking','','quiet')}</div>`);
    $('#fraseTipo').onchange=event=>{$('#fraseTexto').value=mensajes[+event.target.value][1];};
  }
  const actions={
    'frases':()=>frases(),
    'copiar-frase':()=>copy($('#fraseTexto').value),
    'movie':()=>window.Sitio.show(),
    'bird-scene':()=>window.Sitio.show(27.8),
    'guide-screen':()=>window.Sitio.guide(),
    'welcome':()=>boot(),
    'remove-photo':()=>{state.settings.photo='';persist();document.querySelectorAll('.profile-controls').forEach(x=>{x.outerHTML=profileControls();});navigation();},
    'social-finish':finishSocial,
    'social-cancel':()=>mutate(()=>{state.social.session=null;},'Sesión cancelada; no se ha añadido tiempo al registro'),
    'social-delete':id=>mutate(()=>{state.social.entries=state.social.entries.filter(x=>x.id!==id);},'Registro eliminado',true),
    'legal-document':id=>{if(!['privacy','THIRD_PARTY'].includes(id))return;modal('Información de Nóstos',`<iframe title="Información de Nóstos" src="./${id}.${id==='THIRD_PARTY'?'txt':'html'}" style="width:100%;height:65vh;border:0;border-radius:12px;background:#092c30"></iframe>`);},
    'confirm-recording-delete':()=>{const fn=pendingRecordingDelete;pendingRecordingDelete=null;closeModal();fn?.();},
    'tutorial':tutorial,'read-help':readHelp,'stop-speaking':()=>window.speechSynthesis?.cancel(),
    'close-tutorial':()=>{$('#lessonDialog')?.close();},
    'calendar-day':date=>{calendarDate=date;render();$('#calendarDayDetail').scrollIntoView({block:'nearest'});},
    'calendar-month':offset=>{const [y,m]=calendarMonth.split('-').map(Number);calendarMonth=C.iso(new Date(y,m-1+Number(offset),1,12)).slice(0,7);render();},
    'calendar-today':()=>{calendarDate=C.today();calendarMonth=calendarDate.slice(0,7);render();},
    'calendar-add':date=>taskEditor('',{date}),
    'local-example':text=>{$('#organizeText').value=text;$('#organizeText').focus();},
    'local-functions':()=>modal('Todo lo que puedes abrir',`<p>Puedes decir «abre» seguido del nombre, o pulsar aquí. Las instrucciones explican qué se guarda y qué no.</p><div class="tool-grid">${Object.entries(names).map(([k,n])=>navBtn(n,k,paths[k]?k:'arrow','secondary small')).join('')}${toolList.map(([id,n])=>btn(n,'open-tool',id,'secondary small')).join('')}</div><p class="mt">También: «qué tengo mañana», «mueve tutoría al viernes», «he terminado corregir exámenes», «guarda una nota» o «avísame en diez minutos».</p>`),
    'interpret-as':type=>presentCommand(NostosAssistant.parse(pendingCommand?.text||localLast,new Date(),type)),
    'resolve-hour':time=>{const cmd=pendingCommand?.command;if(cmd)presentCommand({...cmd,time,ambiguous:false});},
    'manage-choice':manageChoice,
    'manage-confirm':()=>{const t=findTask(pendingCommand?.id),cmd=pendingCommand?.command;if(!t||!cmd)return;closeModal();mutate(()=>{if(cmd.operation==='delete')state.tasks=state.tasks.filter(x=>x.id!==t.id);else{t.completed=true;t.completedAt=new Date().toISOString();}},cmd.operation==='delete'?'Entrada eliminada':'Entrada completada',true);pendingCommand=null;},
    'clear-command-parts':()=>{commandParts=[];closeModal();},
    'next-command':()=>{if(commandParts.length)handleVoice(commandParts.shift());},

    'close-modal':()=>closeModal(), 'new-task':()=>taskEditor(), 'task-edit':id=>taskEditor(id), 'task-menu':taskMenu,
    'task-toggle':id=>mutate(()=>{const t=findTask(id);if(t){t.completed=!t.completed;t.completedAt=t.completed?new Date().toISOString():'';}},'Tarea actualizada',true),
    'task-tomorrow':id=>{closeModal();mutate(()=>{const t=findTask(id);if(t){t.date=C.addDays(C.today(),1);t.completed=false;t.completedAt='';}},'Movida a mañana',true);},
    'task-priority':id=>{closeModal();mutate(()=>{const t=findTask(id);if(t)t.priority=!t.priority;},'Prioridad actualizada',true);},
    'task-delete':id=>{closeModal();mutate(()=>{state.tasks=state.tasks.filter(t=>t.id!==id);},'Tarea eliminada',true);},
    'series-delete':id=>{const n=state.tasks.filter(t=>t.seriesId===id&&!t.completed).length;modal('Eliminar pendientes de la serie',`<p>Se eliminarán ${n} ocurrencias pendientes. Las completadas se conservarán.</p><div class="dialog-actions">${btn('Eliminar '+n+' pendientes','confirm-series-delete',id,'danger')}${btn('Cancelar','close-modal','','secondary')}</div>`);},
    'confirm-series-delete':id=>{closeModal();mutate(()=>{state.tasks=state.tasks.filter(t=>t.seriesId!==id||t.completed);},'Pendientes de la serie eliminadas',true);},
    'task-calendar':id=>{const t=findTask(id);if(t)exportCalendar([t]);}, 'export-calendar':()=>exportCalendar(state.tasks.filter(t=>!t.completed)),
    'energy':id=>mutate(()=>{state.settings.energy=Number(id);},'Energía actualizada'),
    'agenda-filter':id=>{filter=id;render();}, 'note-filter':id=>{noteFilter=id;render();},
    'note-to-task':id=>{const n=state.notes.find(n=>n.id===id);if(n)taskEditor('',{title:n.text.split('\n')[0].slice(0,500),notes:n.text.slice(0,5000)});},
    'note-edit':id=>{const n=state.notes.find(n=>n.id===id);if(n)noteDialog(n.kind,id);},
    'note-delete':id=>mutate(()=>{state.notes=state.notes.filter(n=>n.id!==id);},'Nota eliminada',true),
    'read-note':id=>{const n=state.notes.find(n=>n.id===id);if(n)speak(n.text);},
    'read-chat':id=>{if(chat[Number(id)])speak(chat[Number(id)].content);}, 'copy-chat':id=>{if(chat[Number(id)])copy(chat[Number(id)].content);},
    'copy':copy,'read-field':id=>speak(document.getElementById(id)?.value||''),
    'dictate':dictate, 'voice':voiceDialog,'voice-retry':text=>{voiceDialog();$('#voiceText').value=text;},
    'confirm-voice-timer':id=>requestTimer(Number(id),'Sesión de foco',''),
    'start-focus':id=>{const t=findTask(id)||selectedTask();focusedTaskId=t?.id||'';requestTimer(Math.min(t?.duration||10,45),t?.title||'Un pequeño comienzo',t?.id||'');},
    'replace-timer':raw=>{const t=JSON.parse(raw);startTimer(t.minutes,t.title,t.taskId);},
    'timer-preset':id=>{const t=state.timer;const preset=()=>{timerAnnounced=false;state.timer={remaining:Number(id)*60000,total:Number(id)*60000,endAt:null,title:t?.title||selectedTask()?.title||'Un pequeño comienzo',taskId:t?.taskId||selectedTask()?.id||'',finished:false};persist();render();};if(t?.endAt){modal('Cambiar la duración',`<p>La sesión actual se reiniciará en pausa con ${Number(id)} minutos.</p><div class="dialog-actions">${btn('Cambiar duración','confirm-preset',id,'')}${btn('Cancelar','close-modal','','secondary')}</div>`);}else preset();},
    'confirm-preset':id=>{if(state.timer)state.timer.endAt=null;closeModal();actions['timer-preset'](id);},
    'timer-toggle':()=>{initAudio();if(!state.timer){startTimer(10,selectedTask()?.title||'Un pequeño comienzo',selectedTask()?.id||'');return;}const t=state.timer;if(t.endAt){t.remaining=remaining();t.endAt=null;}else{if(t.remaining<=0)t.remaining=t.total;t.finished=false;timerAnnounced=false;t.endAt=Date.now()+t.remaining;}persist();render();},
    'timer-reset':()=>{if(state.timer){state.timer.remaining=state.timer.total;state.timer.endAt=null;state.timer.finished=false;timerAnnounced=false;persist();render();}},
    'focus-complete':()=>{const t=findTask(state.timer?.taskId||focusedTaskId);mutate(()=>{if(t){t.completed=true;t.completedAt=new Date().toISOString();}state.timer=null;},t?'Tarea completada. Puedes descansar.':'Sesión cerrada.',true);},
    'transition':()=>requestTimer(2,'Puente de transición',''), 'breadcrumb':()=>noteDialog('context'), 'open-tool':openTool,
    'refuge':()=>openTool('refuge'),'close-refuge':()=>{$('#refuge').hidden=true;$('#main').focus();},'silence':silence,
    'ground-next':()=>{groundStep=Math.min(5,groundStep+1);renderGround();},'ground-reset':()=>{groundStep=0;renderGround();},
    'reward':level=>{const choices={low:['Escucha una canción que ya conoces.','Mira por la ventana sin hacer nada más.','Busca una textura o un objeto agradable.'],mid:['Prepara algo que te apetezca beber.','Cambia un momento de habitación.','Dibuja sin intención de terminar nada.'],high:['Camina a un ritmo cómodo durante un minuto.','Muévete con una canción, como prefieras.','Estira suavemente si te resulta agradable.']};const arr=choices[level]||choices.low;$('#rewardResult').textContent=arr[Math.floor(Math.random()*arr.length)];},
    'shred':()=>{$('#shredText').value='';window.speechSynthesis?.cancel();toast('Campo vaciado. Puedes dejarlo aquí.');},
    'sound-start':()=>{stopSound();initAudio();if(!audioContext){toast('Audio no disponible.');return;}soundGain=audioContext.createGain();soundGain.gain.value=Number($('#soundVolume').value)/100;soundGain.connect(audioContext.destination);const type=$('#soundType').value;if(type==='brown'){const buffer=audioContext.createBuffer(1,audioContext.sampleRate*4,audioContext.sampleRate),data=buffer.getChannelData(0);let last=0;for(let i=0;i<data.length;i++){last=(last+.02*(Math.random()*2-1))/1.02;data[i]=last*3.5;}soundNode=audioContext.createBufferSource();soundNode.buffer=buffer;soundNode.loop=true;}else{soundNode=audioContext.createOscillator();soundNode.frequency.value=Number(type);soundNode.type='sine';}soundNode.connect(soundGain);soundNode.start();toast('Sonido activo. Puedes detenerlo desde este panel o Calma.');},
    'sound-stop':()=>{stopSound();toast('Sonido detenido.');},
    'shield-delete':id=>{state.shields.splice(Number(id),1);persist();openTool('shields');},
    'alarm-cancel':()=>{state.alarm=null;persist();closeModal();toast('Alarma cancelada.');},
    'routine-add':()=>routineEditor(),'routine-edit':routineEditor,
    'routine-delete':id=>mutate(()=>{state.routines=state.routines.filter(r=>r.id!==id);},'Ritual eliminado',true),
    'routine-reset':id=>mutate(()=>{delete state.routineDone[C.today()+'_'+id];},'Lista de hoy reiniciada',true),
    'media-add':()=>mediaEditor(),'media-edit':mediaEditor,'media-play':playMedia,
    'media-delete':id=>mutate(()=>{state.media=state.media.filter(m=>m.id!==id);},'Enlace eliminado',true),
    'backup':backup,'share-backup':shareBackup,'install':install,
    'persist-storage':async()=>{if(!navigator.storage?.persist){toast('El navegador no ofrece esta opción. Exporta una copia.');return;}try{const granted=await navigator.storage.persist();toast(granted?'El navegador ha concedido almacenamiento persistente.':'El navegador no lo ha concedido. Mantén tus copias.');}catch{toast('No se pudo solicitar la conservación.');}},
    'notifications':async()=>{if(!('Notification'in window)){toast('No disponibles en este navegador.');return;}const p=await Notification.requestPermission();toast(p==='granted'?'Permiso concedido. No programa avisos con la app cerrada.':'Sin permiso. Los avisos en pantalla siguen disponibles.');},
    'offline-status':async()=>{const reg=await navigator.serviceWorker?.getRegistration();toast(reg?.active?'El motor sin conexión está activo. Compruébalo abriendo la app en modo avión.':'Todavía no hay motor sin conexión activo. Usa la web HTTPS, recarga y espera unos segundos.');},
    'migrate':()=>importLegacy(oldData()),
    'confirm-legacy':()=>{if(!importDraft?.legacy)return;const d=importDraft;closeModal();mutate(()=>{const ids=new Set(state.tasks.map(t=>t.id));state.tasks.push(...d.tasks.filter(t=>!ids.has(t.id)));for(const n of d.notes)if(!state.notes.some(x=>x.kind===n.kind&&x.text===n.text))state.notes.push(n);for(const m of d.media)if(!state.media.some(x=>x.url===m.url))state.media.push(m);state.shields=[...new Set([...state.shields,...d.shields])];state.migrated=true;},'Datos anteriores importados',true);importDraft=null;},
    'confirm-import':()=>{if(!importDraft?.backup)return;backup();const next=importDraft.backup;closeModal();mutate(()=>{state=next;},'Copia importada. Se ha preparado una copia de los datos anteriores.',true);importDraft=null;},
    'undo':()=>{if(undoState){state=undoState;undoState=null;persist();render();toast('Cambio deshecho.');}},
    'ai-config':aiConfig,'forget-key':()=>{aiKey='';aiConfig();},
    'cancel-ai':()=>abortAI?.abort(),'clear-chat':()=>{abortAI?.abort();chat=[];render();},
    'prompt':id=>{$('#chatInput').value=prompts[Number(id)][1];$('#chatInput').focus();},
    'load-models':async()=>{const form=$('#aiConfigForm'),key=form.elements.key.value.trim();if(!key){toast('Introduce tu clave para consultar modelos.');return;}try{const r=await fetch('https://api.groq.com/openai/v1/models',{headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error();const data=await r.json();const select=$('#availableModels');if(!select)return;select.innerHTML=options(data.data.filter(m=>m.id&&!/whisper|tts|orpheus|guard/i.test(m.id)).map(m=>m.id),state.settings.model);select.hidden=false;toast('Modelos de tu cuenta consultados.');}catch{toast('No se pudieron consultar los modelos. Revisa conexión y clave.');}}
  };
  document.addEventListener('click',event=>{
    const el=event.target.closest('[data-action],[data-nav]');if(!el)return;
    event.preventDefault();
    if(el.dataset.nav){if($('#modal').open)closeModal();if(el.dataset.nav==='calm'){stopSound();window.speechSynthesis?.cancel();document.querySelectorAll('audio,video').forEach(x=>x.pause());}navigate(el.dataset.nav);return;}
    const fn=actions[el.dataset.action];if(fn){try{const p=fn(el.dataset.id||'');if(p?.catch)p.catch(()=>toast('No se pudo completar la acción. Tus datos siguen disponibles.'));}catch(err){console.error('Action error',el.dataset.action,err);toast('No se pudo completar esta acción.');}}
  });
  document.addEventListener('submit',async event=>{
    event.preventDefault();const form=event.target,fd=new FormData(form),v=Object.fromEntries(fd);if(!form.checkValidity()){form.reportValidity();return;}
    if(form.id==='taskForm') {
      if(!C.validDate(v.date)||!v.title.trim()){toast('Comprueba el título y la fecha.');return;}
      const base={...v,title:v.title.trim(),duration:Number(v.duration),energy:Number(v.energy),priority:fd.has('priority')};
      const id=form.dataset.id,t=findTask(id);
      closeModal();mutate(()=>{if(t){if(v.scope==='series'&&t.seriesId){for(const other of state.tasks.filter(x=>x.seriesId===t.seriesId&&!x.completed))Object.assign(other,C.task({...other,...base,date:other.date}));}else Object.assign(t,C.task({...t,...base}));}else state.tasks.push(...C.makeSeries(base,v.rule,Number(v.count)));},t?'Cita actualizada':'Añadido a tu agenda',true);
    }
    if(form.id==='captureForm'){if(!v.text.trim())return;mutate(()=>state.notes.push({id:C.id(),kind:v.kind,text:v.text.trim(),created:new Date().toISOString()}),'Nota guardada');}
    if(form.id==='listenForm'){if(!v.text.trim())return;const text=[v.source,v.position?'Punto de escucha: '+v.position:'',v.text].filter(Boolean).join('\n');mutate(()=>state.notes.push({id:C.id(),kind:'audio',text,created:new Date().toISOString()}),'Nota de escucha guardada');}
    if(form.id==='noteForm'){if(!v.text.trim())return;const id=form.dataset.id,kind=form.dataset.kind;closeModal();mutate(()=>{const n=state.notes.find(n=>n.id===id);if(n)n.text=v.text.trim();else state.notes.push({id:C.id(),kind,text:v.text.trim(),created:new Date().toISOString()});},'Contexto guardado');}
    if(form.id==='voiceForm')handleVoice(v.command);
    if(form.id==='organizeForm')handleVoice(v.text);
    if(form.id==='queryDayForm'){if(C.validDate(v.date))presentCommand({type:'list',date:v.date});}
    if(form.id==='localTimerForm')requestTimer(Number(v.minutes),'Un pequeño comienzo','');
    if(form.id==='voiceNoteForm'){if(!v.text.trim())return;closeModal();mutate(()=>state.notes.push({id:C.id(),kind:['idea','context','audio'].includes(v.kind)?v.kind:'idea',text:v.text.trim(),created:new Date().toISOString()}),'Nota guardada en Captura');}
    if(form.id==='alarmForm'){
      const at=new Date(`${v.date}T${v.time}:00`).getTime();if(!C.validDate(v.date)||!Number.isFinite(at)||at<=Date.now()){toast('Elige una fecha y hora futuras.');return;}
      if(event.submitter?.value==='calendar'){exportCalendar([C.task({id:C.id(),title:v.title,date:v.date,time:v.time,duration:5})],0);return;}
      initAudio();state.alarm={at,title:v.title.trim()};persist();closeModal();toast('Aviso activado para '+new Date(at).toLocaleString('es-ES'));sayStatus('Alarma activada para '+new Date(at).toLocaleString('es-ES'));
    }
    if(form.id==='microForm'){$('#microResult').innerHTML=`<div class="notice"><strong>Solo este gesto</strong><p class="mt">${e(microstep(v.text))}</p>${btn('Dar dos minutos a este comienzo','confirm-voice-timer','2','secondary small')}</div>`;}
    if(form.id==='oracleForm'){const choices=v.text.split(/\n|,/).map(x=>x.trim()).filter(Boolean);if(!choices.length)return;$('#oracleResult').hidden=false;$('#oracleResult').textContent=choices[Math.floor(Math.random()*choices.length)];}
    if(form.id==='shieldForm'){if(!v.text.trim())return;state.shields.push(v.text.trim());persist();openTool('shields');}
    if(form.id==='emailForm'){const p=event.submitter?.value;const url=p==='outlook'?`https://outlook.live.com/mail/0/deeplink/compose?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.body)}`:`https://mail.google.com/mail/u/0/?view=cm&fs=1&su=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.body)}`;window.open(url,'_blank','noopener,noreferrer');}
    if(form.id==='routineForm'){const steps=v.steps.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30);if(!v.title.trim()||!steps.length)return;const id=form.dataset.id;closeModal();mutate(()=>{const r=state.routines.find(r=>r.id===id);if(r){r.title=v.title.trim();r.steps=steps;delete state.routineDone[C.today()+'_'+id];}else state.routines.push({id:C.id(),title:v.title.trim(),steps});},'Ritual guardado');}
    if(form.id==='wellbeingForm'){const check={date:C.today(),energy:Number(v.energy),social:Number(v.social),light:Number(v.light),noise:Number(v.noise),tension:Number(v.tension)};mutate(()=>{state.settings.energy=check.energy;state.settings.capacity=Number(v.capacity);state.checkins=state.checkins.filter(c=>c.date!==check.date);state.checkins.push(check);},'Registro guardado');if(Math.max(check.light,check.noise,check.tension)>=70)toast('Has indicado bastante carga. Puedes reducir un estímulo o abrir Calma.');}
    if(form.id==='socialBudgetForm'){mutate(()=>{state.social.budget=Math.max(1,Math.min(1440,Number(v.budget)||30));},'Tu referencia diaria está guardada');}
    if(form.id==='socialStartForm'){if(state.social.session){toast('Termina o cancela la sesión actual antes de empezar otra.');return;}const minutes=Math.max(1,Math.min(240,Number(v.minutes)||10));mutate(()=>{state.social.session={start:Date.now(),end:Date.now()+minutes*60000,network:v.network.trim().slice(0,60)||'Redes'};},'Sesión iniciada. Vuelve a Nóstos para revisar el tiempo.');}
    if(form.id==='socialLogForm'){if(!C.validDate(v.date))return;mutate(()=>state.social.entries.push({id:C.id(),date:v.date,network:v.network.trim().slice(0,60)||'Redes',minutes:Math.max(1,Math.min(1440,Number(v.minutes)||1))}),'Tiempo añadido al registro');}
    if(form.id==='settingsForm'){mutate(()=>{Object.assign(state.settings,{name:v.name.trim(),profileReady:true,theme:v.theme});for(const k of ['owlSpeech','calm','large','motion','sound','haptics'])state.settings[k]=fd.has(k);},'Preferencias guardadas');if(state.settings.sound)initAudio();}
    if(form.id==='mediaForm'){const url=C.safeURL(v.url);if(!url){toast('Introduce un enlace HTTP o HTTPS válido.');return;}const id=form.dataset.id;closeModal();mutate(()=>{const m=state.media.find(m=>m.id===id);const data={title:v.title.trim(),url,position:v.position,notes:v.notes};if(m)Object.assign(m,data);else state.media.push({id:C.id(),...data});},'Enlace guardado');}
    if(form.id==='aiConfigForm'){aiKey=v.key.trim();state.settings.model=v.model.trim();persist();closeModal();render();toast(aiKey?'Clave activa solo en esta sesión.':'Conversación sin clave.');}
    if(form.id==='chatForm'){if(v.text.trim())sendAI(v.text.trim());}
    if(form.id==='c1Form'){if(v.text.trim())c1Review(v.text.trim());}
    if(form.id==='c1ConfirmForm'){
      if(!C.validDate(v.date)||!importDraft?.c1)return;const text=importDraft.c1;const titles=fd.getAll('pick').map(i=>v['action'+i]).concat(v.extra.split('\n')).map(t=>t.trim()).filter(Boolean);closeModal();mutate(()=>{state.notes.push({id:C.id(),kind:'c1',text,created:new Date().toISOString()});for(const title of titles)state.tasks.push(C.task({id:C.id(),title,date:v.date,notes:'Importada de una nota OneMira C1',category:'Personal',duration:15,energy:2}));},`Transcripción y ${titles.length} acciones guardadas`,true);importDraft=null;
    }
  });
  document.addEventListener('input',event=>{
    const el=event.target;
    if(el.dataset.output)document.getElementById(el.dataset.output).textContent=el.value;
    if(el.id==='soundVolume'&&soundGain)soundGain.gain.setTargetAtTime(Number(el.value)/100,audioContext.currentTime,.1);
    if(el.id==='noteSearch'){query=el.value;$('#notesResults').innerHTML=noteCards(state.notes.filter(n=>(noteFilter==='all'||n.kind===noteFilter)&&n.text.toLowerCase().includes(query.toLowerCase())));}
    if(el.id==='agendaSearch'){query=el.value;let tasks=sorted(state.tasks.filter(t=>filter==='done'?t.completed:!t.completed));if(filter==='today')tasks=tasks.filter(t=>t.date<=C.today());if(filter==='week')tasks=tasks.filter(t=>t.date>=C.today()&&t.date<=C.addDays(C.today(),7));tasks=tasks.filter(t=>[t.title,t.category,t.notes].join(' ').toLowerCase().includes(query.toLowerCase()));$('#agendaResults').innerHTML=agendaGroups(tasks,[...new Set(tasks.map(t=>t.date))]);}
  });
  document.addEventListener('change',async event=>{
    const el=event.target;
    if(el.id==='owlSpeechToggle'){state.settings.owlSpeech=el.checked;persist();if(el.checked)speak('Soy tu canario. Leeré las propuestas y confirmaciones con la voz local de este dispositivo.');else window.speechSynthesis?.cancel();}
    if(el.dataset.routine){const key=C.today()+'_'+el.dataset.routine,index=Number(el.dataset.index);state.routineDone[key]||=[];state.routineDone[key]=el.checked?[...new Set([...state.routineDone[key],index])]:state.routineDone[key].filter(i=>i!==index);persist();render();}
    if(el.id==='availableModels')$('#aiConfigForm').elements.model.value=el.value;
    if(el.id==='emailTemplate'){
      const templates={blank:['',''],families:['Seguimiento académico de Latín / Griego','Estimada familia:\n\nMe pongo en contacto para comentar la evolución de [nombre] en la asignatura.\n\n[Observaciones y propuestas concretas].\n\nUn saludo,'],adult:['Seguimiento de tu aprendizaje','Hola, [nombre]:\n\nQuería compartir contigo [observación concreta] y proponerte [siguiente paso].\n\nSi necesitas que aclaremos algún punto, podemos verlo en tutoría.\n\nUn saludo,'],materials:['Materiales de clase','Hola:\n\nLos materiales están disponibles en [enlace].\n\nPara empezar, revisad [apartado].\n\nUn saludo,'],limit:['Mensaje recibido','Hola:\n\nHe recibido tu mensaje. Lo revisaré dentro de mi horario de trabajo y te responderé en cuanto pueda.\n\nUn saludo,']};const [s,b]=templates[el.value];$('#emailForm').elements.subject.value=s;$('#emailBody').value=b;
    }
    if(el.id==='c1File'){
      const f=el.files[0];if(!f)return;if(f.size>2000000){toast('El archivo supera 2 MB. Exporta una transcripción más pequeña.');return;}
      try{const text=await f.text();if(text.length>200000){toast('La transcripción supera 200.000 caracteres. Divídela antes de importar.');return;}$('#c1Text').value=text;toast('Archivo cargado. Pulsa Revisar e importar.');}catch{toast('No se pudo leer el archivo.');}
    }
    if(el.id==='backupFile'){
      const f=el.files[0];if(!f)return;if(f.size>20000000){toast('La copia supera 20 MB.');return;}
      try{const raw=JSON.parse(await f.text());if(raw.agenda||raw.nexus_agenda||raw.ram){importLegacy(raw);return;}const clean=C.normalize(raw);importDraft={backup:clean};modal('Revisar copia',`<p>Se importarán <strong>${clean.tasks.length} tareas</strong>, <strong>${clean.notes.length} notas</strong> y <strong>${clean.routines.length} rutinas</strong>.</p><p class="muted text-small">Esto sustituye tus datos actuales. Antes se preparará su copia para descargar. Las entradas con formato no válido se omiten.</p>${clean.tasks.length!==raw.tasks.length||clean.notes.length!==raw.notes.length?'<div class="notice">Hay entradas duplicadas, inválidas o que exceden el límite y no se importarán.</div>':''}<div class="dialog-actions">${btn('Crear copia y sustituir','confirm-import','','')}${btn('Cancelar','close-modal','','secondary')}</div>`);}catch{toast('Archivo no válido. Tus datos no se han modificado.');}el.value='';
    }
    if(el.id==='localAudio'){
      const f=el.files[0];if(!f)return;if(localAudioURL)URL.revokeObjectURL(localAudioURL);localAudioURL=URL.createObjectURL(f);$('#playerArea').innerHTML=`<h3>${e(f.name)}</h3><audio class="media-file" id="audioPlayer" controls src="${localAudioURL}"></audio><label class="field mt"><span>Velocidad</span><select id="audioSpeed">${options([['0.75','0,75×'],['1','1×'],['1.25','1,25×'],['1.5','1,5×'],['2','2×']],'1')}</select></label><p class="tiny muted">El archivo no se sube ni se conserva. Vuelve a seleccionarlo después de cerrar.</p>`;
      const player=$('#audioPlayer');player.addEventListener('error',()=>toast('El navegador no puede reproducir este formato de audio.'));
      if('mediaSession'in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:f.name,artist:'Nóstos · audio local'});try{navigator.mediaSession.setActionHandler('play',()=>player.play());navigator.mediaSession.setActionHandler('pause',()=>player.pause());navigator.mediaSession.setActionHandler('seekbackward',()=>{player.currentTime=Math.max(0,player.currentTime-15);});navigator.mediaSession.setActionHandler('seekforward',()=>{if(Number.isFinite(player.duration))player.currentTime=Math.min(player.duration,player.currentTime+15);});}catch{}}
    }
    if(el.id==='audioSpeed'&&$('#audioPlayer'))$('#audioPlayer').playbackRate=Number(el.value);
  });
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;});
  window.addEventListener('appinstalled',()=>toast('Nóstos se ha instalado.'));
  window.addEventListener('online',()=>navigation());window.addEventListener('offline',()=>navigation());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateTimer();if(previousDay!==C.today()){previousDay=C.today();render();}}});
  document.addEventListener('keydown',event=>{if(event.altKey&&event.key.toLowerCase()==='v'){event.preventDefault();voiceDialog();}if(event.key==='Escape'&&!$('#refuge').hidden){$('#refuge').hidden=true;$('#main').focus();}});
  $('#modal').addEventListener('close',()=>{if(recognition&&speechTarget&&!document.getElementById(speechTarget)){recognition.abort();recognition=null;}});
  window.addEventListener('storage',event=>{if(event.key===KEY&&event.newValue){try{state=C.normalize(JSON.parse(event.newValue));if(!$('#modal').open&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))render();toast('Datos actualizados desde otra pestaña.');}catch{toast('No se pudo leer el cambio de otra pestaña.');}}});
  setInterval(updateTimer,1000);
  function profileControls(){return `<div class="profile-controls"><span class="avatar profile-photo">${state.settings.photo?`<img src="${e(state.settings.photo)}" alt="Tu foto de perfil">`:e((state.settings.name||'N')[0].toUpperCase())}</span><button type="button" class="secondary small" data-photo-picker>Elegir foto</button><input type="file" class="profile-picker" accept="image/jpeg,image/png,image/webp" hidden>${state.settings.photo?btn('Quitar foto','remove-photo','','quiet small'):''}<p class="tiny muted">JPG, PNG o WebP · máximo 10 MB. Se guarda una copia pequeña en este dispositivo.</p></div>`;}
  document.addEventListener('click',event=>{const b=event.target.closest('[data-photo-picker]');if(b)b.parentElement.querySelector('.profile-picker').click();});
  function refreshWelcomePhoto(){if($('#welcomePhoto'))$('#welcomePhoto').innerHTML=profileControls();}
  document.addEventListener('change',async event=>{
    const input=event.target;if(!input.matches('.profile-picker'))return;
    const file=input.files?.[0];if(!file)return;
    const report=message=>{toast(message);if(!$('#boot').hidden)$('#welcomeStatus').textContent=message;};
    if(file.size>10*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type)){report('Elige una imagen JPG, PNG o WebP de hasta 10 MB.');return;}
    const url=URL.createObjectURL(file);
    try{const img=new Image();img.src=url;await img.decode();if(!img.naturalWidth||!img.naturalHeight)throw Error();const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const size=Math.min(img.naturalWidth,img.naturalHeight);canvas.getContext('2d').drawImage(img,(img.naturalWidth-size)/2,(img.naturalHeight-size)/2,size,size,0,0,256,256);const previous=state.settings.photo;state.settings.photo=canvas.toDataURL('image/jpeg',.82);if(!persist()){state.settings.photo=previous;report('No se pudo guardar la foto. Conservamos la anterior.');return;}document.querySelectorAll('.profile-controls').forEach(x=>{x.outerHTML=profileControls();});navigation();report('Foto guardada en este dispositivo.');}catch{report('No se ha podido abrir esta imagen. Prueba con otra.');}finally{URL.revokeObjectURL(url);}
  });
  function socialPage(){
    const entries=state.social.entries.filter(x=>x.date===C.today()),total=entries.reduce((n,x)=>n+x.minutes,0),session=state.social.session;
    return heading('ΚΑΙΡΌΣ · TIEMPO ELEGIDO','Tus redes, a tu ritmo.','Planifica una sesión y revisa después el tiempo que has usado.')+`<div class="notice mb">Es un registro manual. Nóstos no ve, mide ni bloquea otras aplicaciones. Si sales o bloqueas el móvil, vuelve aquí para revisar el reloj: el aviso puede esperar hasta tu regreso.</div><div class="grid two"><section class="card"><h2>Hoy has registrado ${total} min</h2><p class="muted">Tu referencia: ${state.social.budget} minutos. ${total>state.social.budget?'Puedes ajustar tu plan; no hay penalizaciones.':'Quedan '+Math.max(0,state.social.budget-total)+' minutos respecto a tu referencia.'}</p><progress value="${Math.min(total,state.social.budget)}" max="${state.social.budget}" aria-label="Tiempo registrado respecto a tu referencia"></progress><form id="socialBudgetForm" class="mt">${formField('Mi referencia diaria (minutos)','budget','number',state.social.budget,'min="1" max="1440" required')}<button type="submit" class="secondary">Guardar referencia</button></form></section><section class="card"><h2>Una sesión con intención</h2>${session?`<p>${e(session.network)}</p><div id="socialClock" class="social-clock" role="timer"></div><p id="socialClockStatus" class="muted"></p><div class="row">${btn('Terminar y revisar minutos','social-finish','','')}${btn('Cancelar sin registrar','social-cancel','','secondary')}</div>`:`<form id="socialStartForm">${formField('Red o actividad','network','text','Redes','maxlength="60" required')}${formField('Minutos que elijo ahora','minutes','number',10,'min="1" max="240" required')}<button type="submit">Iniciar sesión</button></form>`}</section></div><section class="card mt"><h2>Añadir tiempo al registro</h2><p class="muted">Puedes consultar el tiempo de pantalla de tu móvil y copiar aquí los minutos. Nóstos no lo importa automáticamente.</p><form id="socialLogForm"><div class="grid two">${formField('Red o actividad','network','text','','maxlength="60" placeholder="Por ejemplo: Instagram" required')}${formField('Fecha','date','date',C.today(),'required')}${formField('Minutos reales','minutes','number',10,'min="1" max="1440" required')}</div><button type="submit">Añadir minutos</button></form></section><section class="card mt"><h2>Tu registro</h2>${state.social.entries.length?`<ul class="plain-list">${[...state.social.entries].reverse().slice(0,60).map(x=>`<li class="row"><span>${e(dateLabel(x.date))} · ${e(x.network)} · <strong>${x.minutes} min</strong></span>${btn('Eliminar','social-delete',x.id,'quiet small')}</li>`).join('')}</ul>`:'<p class="muted">Todavía no hay registros. Empieza cuando te venga bien.</p>'}</section>`;
  }
  function updateSocial(){const session=state.social.session;if(!session||!$('#socialClock'))return;const remaining=Math.max(0,Math.ceil((session.end-Date.now())/1000));$('#socialClock').textContent=`${Math.floor(remaining/60).toString().padStart(2,'0')}:${(remaining%60).toString().padStart(2,'0')}`;$('#socialClockStatus').textContent=remaining?'Cuando vuelvas, pulsa Terminar y revisa los minutos reales.':'Tu tiempo previsto ha terminado. Puedes parar y revisar la sesión.';}
  function finishSocial(){const session=state.social.session;if(!session)return;const elapsed=Math.max(1,Math.min(1440,Math.ceil((Date.now()-session.start)/60000)));modal('Revisa tu sesión',`<p>Han pasado ${elapsed} minutos desde que la empezaste. Eso no indica cuánto has usado la red. Corrige los minutos y la fecha antes de guardarlos.</p><form id="socialFinishForm"><div>${formField('Red o actividad','network','text',session.network,'maxlength="60" required')}${formField('Fecha del registro','date','date',C.today(),'required')}${formField('Minutos reales de uso','minutes','number',elapsed,'min="1" max="1440" required')}</div><button type="submit">Confirmar minutos</button>${btn('Seguir con la sesión','close-modal','','secondary')}</form>`);}
  document.addEventListener('submit',event=>{if(event.target.id!=='socialFinishForm')return;event.preventDefault();if(!state.social.session)return;const fd=new FormData(event.target),date=fd.get('date');if(!C.validDate(date))return;closeModal();mutate(()=>{state.social.entries.push({id:C.id(),network:String(fd.get('network')).trim().slice(0,60)||'Redes',date,minutes:Math.max(1,Math.min(1440,Number(fd.get('minutes'))||1))});state.social.session=null;},'Sesión revisada y guardada');});
  setInterval(updateSocial,1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateSocial();});
  $('#quietStart').onclick=()=>{
    state.settings.calm=!state.settings.calm;
    $('#quietStart').setAttribute('aria-pressed',String(state.settings.calm));
    persist();
    applyPreferences();
  };
  let welcomePlayer;
  function getWelcomePlayer(){
    if(!welcomePlayer)welcomePlayer=NostosWelcomePlayer.create({video:$('#welcomeVideo'),button:$('#loadWelcomeVideo'),status:$('#welcomeVideoStatus'),environment:window,makeTrack:()=>document.createElement('track')});
    return welcomePlayer;
  }
  function loadWelcomeVideo(seconds=0){return getWelcomePlayer().play(seconds);}
  function boot(){
    const boot=$('#boot');boot.hidden=false;boot.removeAttribute('aria-hidden');document.body.classList.add('welcome-open');
    for(const selector of ['#sidebar','.shell','#mobileNav','#athenaCompanion'])$(selector).inert=true;
    $('#welcomeName').value=state.settings.name;$('#welcomeGreeting').textContent=state.settings.profileReady?'Volver a mi espacio':'Tu espacio en Nóstos';refreshWelcomePhoto();
    $('#welcomeChapters').innerHTML=(window.NostosTour||[]).map((chapter,i)=>`<details><summary>${String(Math.floor(chapter.start/60)).padStart(2,'0')}:${String(chapter.start%60).padStart(2,'0')} · ${e(chapter.title)}</summary><p>${e(chapter.text)}</p><button type="button" class="secondary small" data-chapter="${chapter.start}">Ver este capítulo</button></details>`).join('');
    $('#welcomeChapters').onclick=event=>{const button=event.target.closest('[data-chapter]');if(button)loadWelcomeVideo(Number(button.dataset.chapter));};
    $('#loadWelcomeVideo').onclick=()=>loadWelcomeVideo(0);
    $('#welcomeForm').onsubmit=event=>{event.preventDefault();const name=$('#welcomeName').value.trim();if(!name){$('#welcomeStatus').textContent='Escribe tu nombre o un apodo para continuar.';return;}state.settings.name=name.slice(0,40);state.settings.profileReady=true;if(!persist()){$('#welcomeStatus').textContent='No se puede guardar el perfil en este navegador. Revisa el almacenamiento antes de continuar.';return;}$('#welcomeVideo').pause();boot.hidden=true;document.body.classList.remove('welcome-open');for(const selector of ['#sidebar','.shell','#mobileNav','#athenaCompanion'])$(selector).inert=false;render();$('#main').focus();};
    $('#skipBoot').disabled=false;$('#welcomeStatus').textContent='';
    getWelcomePlayer().prepare().catch(()=>{});
    $('#quietStart').setAttribute('aria-pressed',String(state.settings.calm));
    boot.scrollTop=0;
  }

  NostosRecording.init({toast,download,task:text=>handleVoice('Añade '+text),saveNote:text=>mutate(()=>state.notes.push({id:C.id(),kind:'audio',text,created:new Date().toISOString()}),'Texto guardado en Captura'),confirmDelete:(title,fn)=>{pendingRecordingDelete=fn;modal('Eliminar grabación',`<p>Se borrarán el audio y el texto de <strong>${e(title)}</strong> en este dispositivo. No se puede deshacer. Exporta antes lo que quieras conservar.</p><div class="dialog-actions">${btn('Eliminar audio y texto','confirm-recording-delete','','danger')}${btn('Conservar','close-modal','','secondary')}</div>`);}});
  const incoming=new URLSearchParams(location.search),shared=[incoming.get('title'),incoming.get('text'),incoming.get('url')].filter(Boolean).join('\n');
  current=names[location.hash.slice(1)]?location.hash.slice(1):'home';render();boot();
  if(shared){navigate('capture',false);$('#captureText').value=shared.slice(0,20000);history.replaceState(null,'',location.pathname+'#capture');toast('Contenido recibido. Revísalo y guarda la nota.');}
  if(!['127.0.0.1','localhost'].includes(location.hostname)&&!window.NOSTOS_PORTABLE&&'serviceWorker'in navigator&&window.isSecureContext&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{console.info('Offline worker not available in this context.');});
})();
