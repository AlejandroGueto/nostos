/* Nexus: domain logic. No network access or browser dependencies. */
(function (root) {
  'use strict';
  const VERSION = 3;
  const categories = ['Personal', 'Clases', 'Proyectos', 'Médicas', 'Familia', 'Asociación'];
  const id = () => typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = () => iso(new Date());
  function validDate(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return false;
    const [y, m, d] = s.split('-').map(Number);
    const dt = new Date(y, m - 1, d, 12);
    return iso(dt) === s && y >= 2000 && y <= 2200;
  }
  function addDays(date, n) {
    const [y, m, d] = date.split('-').map(Number);
    return iso(new Date(y, m - 1, d + n, 12));
  }
  function occurrence(date, rule, index) {
    if (rule === 'monthly') {
      const [y, m, d] = date.split('-').map(Number);
      const target = new Date(y, m - 1 + index, 1, 12);
      const end = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
      target.setDate(Math.min(d, end));
      return iso(target);
    }
    return addDays(date, index * ({daily: 1, weekly: 7, biweekly: 14}[rule] || 0));
  }
  const text = (x, max = 20000) => typeof x === 'string' ? x.slice(0, max) : '';
  const bounded = (x, low, high, fallback) => Number.isFinite(Number(x)) ? Math.max(low, Math.min(high, Number(x))) : fallback;
  function task(raw) {
    if (!raw || typeof raw !== 'object' || !text(raw.title || raw.text, 500).trim() || !validDate(raw.date)) return null;
    return {
      id: text(raw.id, 100) || id(), title: text(raw.title || raw.text, 500).trim(), date: raw.date,
      time: /^([01]\d|2[0-3]):[0-5]\d$/.test(raw.time || '') ? raw.time : '',
      category: categories.includes(raw.category) ? raw.category : 'Personal',
      duration: bounded(raw.duration, 1, 480, 15), energy: bounded(raw.energy, 1, 3, 2),
      priority: Boolean(raw.priority), completed: Boolean(raw.completed),
      completedAt: text(raw.completedAt, 40), notes: text(raw.notes, 5000),
      seriesId: text(raw.seriesId, 100), rule: text(raw.rule, 20), index: bounded(raw.index, 0, 104, 0)
    };
  }
  function makeSeries(base, rule = 'none', count = 1) {
    if (!task(base)) throw new Error('Título y fecha válidos necesarios.');
    const n = rule === 'none' ? 1 : Math.floor(bounded(count, 2, 104, 12));
    const seriesId = n > 1 ? id() : '';
    return Array.from({length: n}, (_, i) => task({...base, id: id(), date: occurrence(base.date, rule, i), seriesId, rule, index: i}));
  }
  function safeURL(value) {
    try {
      const u = new URL(value);
      return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password ? u.href : '';
    } catch { return ''; }
  }
  function youtube(value) {
    try {
      const u = new URL(value);
      const host = u.hostname.replace(/^www\./, '').replace(/^m\./, '');
      let vid = host === 'youtu.be' ? u.pathname.slice(1) : ['youtube.com', 'youtube-nocookie.com'].includes(host) ? (u.searchParams.get('v') || u.pathname.split('/')[2]) : '';
      return /^[a-zA-Z0-9_-]{11}$/.test(vid || '') ? vid : '';
    } catch { return ''; }
  }
  function ivoox(value) {
    try {
      const u = new URL(value);
      if (!/(^|\.)ivoox\.com$/.test(u.hostname)) return '';
      return (u.pathname.match(/(?:_rf_|_aj_|player_ej_)(\d+)(?:_|\.)/) || [])[1] || '';
    } catch { return ''; }
  }
  function validPhoto(s){return typeof s==='string'&&s.length<=250000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);}
  function initial() {
    return {version: VERSION, tasks: [], notes: [], media: [], shields: [], checkins: [], routineDone: {},
      routines: [{id: id(), title: 'Abrir el día', steps: ['Mirar la agenda', 'Elegir una prioridad', 'Preparar agua y material']}, {id: id(), title: 'Cerrar y desconectar', steps: ['Guardar una miga de pan', 'Anotar lo pendiente', 'Cerrar las herramientas de trabajo']}],
      social:{budget:30,entries:[],session:null},
      settings: {profileReady:false,photo:'',owlSpeech:false,name: '', theme: 'dark', calm: false, large: false, motion: false, sound: false, haptics: false, energy: 2, capacity: 90, model: 'openai/gpt-oss-120b'},
      timer: null, alarm: null, lastBackup: '', migrated: false};
  }
  function normalize(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.tasks) || !Array.isArray(raw.notes) || raw.version !== VERSION) throw new Error('No es una copia Nexus 3 válida.');
    const clean = initial();
    clean.tasks = raw.tasks.slice(0, 10000).map(task).filter(Boolean);
    clean.tasks = clean.tasks.filter((t, i, a) => a.findIndex(x => x.id === t.id) === i);
    clean.notes = raw.notes.slice(0, 5000).filter(n => n && typeof n.text === 'string').map(n => ({id: text(n.id,100) || id(), text: text(n.text,200000), kind: ['idea','context','audio','c1'].includes(n.kind) ? n.kind : 'idea', created: Number.isFinite(Date.parse(n.created)) ? n.created : new Date().toISOString()}));
    clean.media = (Array.isArray(raw.media) ? raw.media : []).slice(0, 1000).filter(m => m && safeURL(m.url)).map(m => ({id: text(m.id,100) || id(), title: text(m.title,300) || 'Enlace guardado', url: safeURL(m.url), position: text(m.position,100), notes: text(m.notes,5000)}));
    clean.shields = (Array.isArray(raw.shields) ? raw.shields : []).filter(s => typeof s === 'string').map(s => text(s,2000)).slice(0,200);
    clean.checkins = (Array.isArray(raw.checkins) ? raw.checkins : []).slice(-180).filter(c => c && validDate(c.date)).map(c => ({date:c.date, energy:bounded(c.energy,1,3,2), social:bounded(c.social,0,100,50), light:bounded(c.light,0,100,0), noise:bounded(c.noise,0,100,0), tension:bounded(c.tension,0,100,0)}));
    if (Array.isArray(raw.routines)) clean.routines = raw.routines.filter(r=>r && typeof r.title==='string' && Array.isArray(r.steps)).slice(0,30).map(r=>({id:text(r.id,100)||id(),title:text(r.title,100),steps:r.steps.filter(s=>typeof s==='string').map(s=>text(s,300)).slice(0,30)}));
    clean.routineDone = Object.fromEntries(Object.entries(raw.routineDone || {}).filter(([k,v])=>k !== '__proto__' && Array.isArray(v)).slice(-100).map(([k,v])=>[k,v.filter(n=>Number.isInteger(n)&&n>=0&&n<30)]));
    const s = raw.settings || {};
    clean.settings = {owlSpeech:!!s.owlSpeech,name:text(s.name,40),profileReady:s.profileReady===true||(!('profileReady' in s)&&!!text(s.name,40)),photo:validPhoto(s.photo)?s.photo:'',theme:['dark','light'].includes(s.theme)?s.theme:'dark',calm:!!s.calm,large:!!s.large,motion:!!s.motion,sound:!!s.sound,haptics:!!s.haptics,energy:bounded(s.energy,1,3,2),capacity:bounded(s.capacity,10,480,90),model:text(s.model,120)||'openai/gpt-oss-120b'};
    if (raw.timer && Number.isFinite(raw.timer.remaining) && raw.timer.remaining >= 0 && Number.isFinite(raw.timer.total)) clean.timer = {remaining:bounded(raw.timer.remaining,0,86400000,0),total:bounded(raw.timer.total,1000,86400000,600000),endAt:Number.isFinite(raw.timer.endAt)?raw.timer.endAt:null,taskId:text(raw.timer.taskId,100),title:text(raw.timer.title,500),finished:!!raw.timer.finished};
    if (raw.alarm && Number.isFinite(raw.alarm.at)) clean.alarm = {at:raw.alarm.at,title:text(raw.alarm.title,500)||'Pausa'};
    const social=raw.social||{};
    clean.social={budget:bounded(social.budget,1,1440,30),entries:[],session:null};
    clean.social.entries=(Array.isArray(social.entries)?social.entries:[]).slice(-2000).filter(x=>x&&validDate(x.date)&&Number.isFinite(x.minutes)&&x.minutes>0).map(x=>({id:text(x.id,100)||id(),date:x.date,network:text(x.network,60)||'Redes',minutes:bounded(x.minutes,1,1440,1)}));
    const session=social.session;
    if(session&&Number.isFinite(session.start)&&Number.isFinite(session.end)&&session.end>session.start&&session.end-session.start<=86400000)clean.social.session={start:session.start,end:session.end,network:text(session.network,60)||'Redes'};
    clean.lastBackup=text(raw.lastBackup,40); clean.migrated=!!raw.migrated;
    return clean;
  }
  function candidates(textValue) {
    return [...new Set(textValue.split(/\r?\n/).map(l=>l.trim()).filter(l=>/^[-*]\s*\[ \]|^(?:pendiente|tarea|acción|acuerdo|recordar)\s*:/i.test(l)).map(l=>l.replace(/^[-*]\s*\[ \]\s*|^(?:pendiente|tarea|acción|acuerdo|recordar)\s*:\s*/i,'')).filter(Boolean))].slice(0,50);
  }
  const icsEscape = str => String(str).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
  function calendar(tasks, leadMinutes = 10) {
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nexus Minerva//ES','CALSCALE:GREGORIAN'];
    const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    for(const t of tasks) {
      const d=t.date.replace(/-/g,'');
      lines.push('BEGIN:VEVENT',`UID:${encodeURIComponent(t.id)}@nexus.local`,`DTSTAMP:${stamp}`,`SUMMARY:${icsEscape(t.title)}`);
      if(t.time) {
        const start=new Date(`${t.date}T${t.time}:00`), end=new Date(start.getTime()+t.duration*60000);
        const fmt=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
        lines.push(`DTSTART:${fmt(start)}`,`DTEND:${fmt(end)}`,'BEGIN:VALARM',leadMinutes===0?'TRIGGER:PT0S':`TRIGGER:-PT${Math.max(1,Math.round(leadMinutes))}M`,'ACTION:DISPLAY',`DESCRIPTION:${icsEscape(t.title)}`,'END:VALARM');
      } else lines.push(`DTSTART;VALUE=DATE:${d}`,`DTEND;VALUE=DATE:${addDays(t.date,1).replace(/-/g,'')}`);
      lines.push(`DESCRIPTION:${icsEscape(t.notes||'Creado en Nexus')}`,'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.map(line=>{let out='',segment=''; for(const ch of line){if(new TextEncoder().encode(segment+ch).length>73){out+=segment+'\r\n ';segment='';}segment+=ch;}return out+segment;}).join('\r\n')+'\r\n';
  }
  function voiceCommand(input, now = new Date()) {
    const original=String(input).trim();
    const plain=original.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.!?]+$/,'');
    const sections={agenda:'agenda',hoy:'home',captura:'capture',biblioteca:'library',foco:'focus',herramientas:'tools',ajustes:'settings',calma:'calm',nostos:'home'};
    const open=plain.match(/^(?:abre|abrir|ir a|muestra)(?: la| el| las| los)? (.+)$/);
    if(open && sections[open[1]]) return {type:'navigate',view:sections[open[1]]};
    const numbers={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintidos:22,veintitres:23,treinta:30,cuarenta:40,cuarentaicinco:45,sesenta:60};
    const number=s=>/^\d+$/.test(s)?Number(s):numbers[s];
    const timer=plain.match(/^(?:pon |inicia |iniciar |un )?(?:un )?(?:temporizador|foco)(?: de)? (\d+|[a-z]+)(?: minutos?)?$/);
    if(timer && number(timer[1])>=1 && number(timer[1])<=180) return {type:'timer',minutes:number(timer[1])};
    if(/^(anota|captura|nota)\s/.test(plain)) return {type:'note',text:original.replace(/^\S+\s+/,'')};
    const isTask=/^(?:anade|crea|crear|nueva tarea|recuerdame)\s/.test(plain);
    const isAlarm=/^(?:pon |crea |activar |activa )?(?:una )?alarma\b/.test(plain);
    if(!isTask && !isAlarm) return {type:'unknown',text:original};
    let date=iso(now), explicitDate=false;
    const dateWords=plain.replace(/de la manana/g,'');
    if(/pasado manana/.test(dateWords)){date=addDays(date,2);explicitDate=true;}
    else if(/\bmanana\b/.test(dateWords)) {date=addDays(date,1);explicitDate=true;}
    if(/\bhoy\b/.test(plain)){date=iso(now);explicitDate=true;}
    const absolute=plain.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if(absolute && validDate(absolute[1])){date=absolute[1];explicitDate=true;}
    const weekdays=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
    const weekday=weekdays.findIndex(day=>new RegExp('\\b'+day+'\\b').test(plain));
    if(weekday>=0){date=addDays(iso(now),((weekday-now.getDay()+7)%7)||7);explicitDate=true;}
    let time='',ambiguous=false;
    const clock=plain.match(/\ba (?:la|las) (\d{1,2}(?::\d{2})?|[a-z]+)(?: (y media|y cuarto|en punto))?(?: (de la manana|de la tarde|de la noche))?/);
    if(clock) {
      let [h,m]=clock[1].includes(':')?clock[1].split(':').map(Number):[number(clock[1]),0];
      if(clock[2]==='y media')m=30;
      if(clock[2]==='y cuarto')m=15;
      if(clock[3]==='de la manana' && h===12)h=0;
      if(['de la tarde','de la noche'].includes(clock[3])&&h<12)h+=12;
      ambiguous=!clock[3] && h>=1&&h<=12;
      if(h>=0 && h<=23 && m<60)time=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
    }
    if(isAlarm) {
      if(time && !explicitDate && new Date(`${date}T${time}:00`)<=now)date=addDays(date,1);
      return {type:'alarm',date,time,ambiguous};
    }
    let title=original.replace(/^(?:añade|anade|crea|crear|nueva tarea|recuérdame|recuerdame)\s+(?:una tarea\s+)?/i,'');
    title=title.replace(/\s+a (?:la|las) (\d{1,2}(?::\d{2})?|[a-záéíóú]+)(?: (?:y media|y cuarto|en punto))?(?: de la (?:mañana|tarde|noche))?/i,'').replace(/\b(?:pasado mañana|mañana|hoy|el lunes|el martes|el miércoles|el jueves|el viernes|el sábado|el domingo|lunes|martes|miércoles|jueves|viernes|sábado|domingo|20\d{2}-\d{2}-\d{2})\b/ig,'').replace(/\s+/g,' ').trim();
    return {type:'task',title,date,time,ambiguous};
  }
  const api={VERSION,categories,id,iso,today,validDate,addDays,occurrence,task,makeSeries,safeURL,youtube,ivoox,initial,normalize,candidates,calendar,voiceCommand};
  if(typeof module!=='undefined') module.exports=api;
  else root.NexusCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
