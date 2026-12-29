/* Canario: deterministic Spanish intent parsing. Runs locally; never calls a service. */
(function(root){
  'use strict';
  const C=typeof module!=='undefined'?require('./core.js'):root.NexusCore;
  const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/¿|¡/g,' ');
  const words={cero:0,un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintiuna:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29,treinta:30,cuarenta:40,cincuenta:50,sesenta:60};
  function number(s){s=fold(s).trim();if(/^\d+$/.test(s))return +s;if(s in words)return words[s];const a=s.split(' y ');return a.length===2&&a[0] in words&&a[1] in words?words[a[0]]+words[a[1]]:NaN;}
  const NUM='(?:\\d{1,3}|(?:treinta|cuarenta|cincuenta)(?: y (?:uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve))?|'+Object.keys(words).sort((a,b)=>b.length-a.length).join('|')+')';
  const weekdays=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
  const months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const pad=n=>String(n).padStart(2,'0');
  function temporal(input,now=new Date()){
    const p=fold(input),ranges=[],warnings=[];
    let date=C.iso(now),time='',explicitDate=false,ambiguous=false,rule='none',duration=15;
    function take(m){if(m)ranges.push([m.index,m.index+m[0].length]);}
    let m=p.match(/\b(?:cada dos semanas|cada 2 semanas|quincenal(?:mente)?|cada semana|semanal(?:mente)?|todos los dias|cada dia|diariamente|cada mes|mensual(?:mente)?)\b/);
    if(m){rule=/dos|2|quincenal/.test(m[0])?'biweekly':/semana/.test(m[0])?'weekly':/mes|mensual/.test(m[0])?'monthly':'daily';take(m);}
    // Times are removed before interpreting mañana as a date.
    m=p.match(new RegExp('\\b(?:a (?:la|las)|sobre (?:la|las)|hacia (?:la|las)) ('+NUM+')(?::([0-5]\\d)| (y media|y cuarto|menos cuarto|en punto)| y ('+NUM+'))?(?: (?:de la|por la) (manana|tarde|noche)| (am|pm))?\\b'));
    if(m){
      let h=number(m[1]),minute=m[2]?+m[2]:m[3]==='y media'?30:m[3]==='y cuarto'?15:m[3]==='menos cuarto'?45:m[4]?number(m[4]):0;
      if(m[3]==='menos cuarto')h=(h+23)%24;
      const period=m[5]||m[6];
      if((period==='tarde'||period==='noche'||period==='pm')&&h<12)h+=12;
      if((period==='manana'||period==='am')&&h===12)h=0;
      if(h>=0&&h<=23&&minute>=0&&minute<60){time=pad(h)+':'+pad(minute);ambiguous=!period&&!m[2]&&h>=1&&h<=12;}
      else warnings.push('No he reconocido una hora válida. Elígela antes de guardar.');
      take(m);
    } else {
      m=p.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
      if(m){time=pad(+m[1])+':'+m[2];take(m);}
      else if(/\b\d{1,2}:\d{2}\b/.test(p))warnings.push('La hora indicada no es válida.');
    }
    let withoutTime=p.split('');for(const[a,b]of ranges)for(let i=a;i<b;i++)withoutTime[i]=' ';withoutTime=withoutTime.join('');
    m=withoutTime.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if(m){explicitDate=true;date=C.validDate(m[1])?m[1]:'';take(m);}
    else if((m=withoutTime.match(/\b(\d{1,2})[\/-](\d{1,2})(?:[\/-](20\d{2}))?\b/))){
      const year=m[3]?+m[3]:now.getFullYear();date=`${year}-${pad(+m[2])}-${pad(+m[1])}`;
      if(!m[3]&&C.validDate(date)&&date<C.iso(now))date=`${year+1}-${pad(+m[2])}-${pad(+m[1])}`;
      explicitDate=true;if(!C.validDate(date))date='';take(m);
    }else if((m=withoutTime.match(new RegExp('\\b('+NUM+') de ('+months.join('|')+')(?: (?:de |del )?(20\\d{2}))?\\b')))){
      const day=number(m[1]),month=months.indexOf(m[2])+1,year=m[3]?+m[3]:now.getFullYear();
      date=`${year}-${pad(month)}-${pad(day)}`;
      if(!m[3]&&C.validDate(date)&&date<C.iso(now))date=`${year+1}-${pad(month)}-${pad(day)}`;
      explicitDate=true;if(!C.validDate(date))date='';take(m);
    }else if((m=withoutTime.match(/\b(pasado manana|manana|hoy)\b/))){date=C.addDays(C.iso(now),m[1]==='hoy'?0:m[1]==='manana'?1:2);explicitDate=true;take(m);}
    else if((m=withoutTime.match(new RegExp('\\b(?:dentro de|en) ('+NUM+') (dias?|semanas?)\\b')))){
      date=C.addDays(C.iso(now),number(m[1])*(m[2].startsWith('semana')?7:1));explicitDate=true;take(m);
    }else if((m=withoutTime.match(new RegExp('\\b(?:(este|el proximo|proximo|el|todos los|cada) )?('+weekdays.join('|')+')(?: (?:de )?(la semana que viene|la proxima semana))?\\b')))){
      const day=weekdays.indexOf(m[2]);let delta=(day-now.getDay()+7)%7;
      if(m[3])delta=7-((now.getDay()+6)%7)+((day+6)%7);
      else if(m[1]==='proximo'||m[1]==='el proximo')delta=delta||7;
      if(m[1]==='todos los'||m[1]==='cada')rule='weekly';
      date=C.addDays(C.iso(now),delta);explicitDate=true;take(m);
    }
    else if(/\b(?:la semana que viene|la proxima semana|este fin de semana|el mes que viene|la proxima semana)\b/.test(withoutTime)){date='';explicitDate=true;warnings.push('Elige el día concreto.');}
    m=p.match(new RegExp('\\b(?:durante|duracion(?: de)?) ('+NUM+') (minutos?|horas?)\\b'));
    if(m){duration=number(m[1])*(m[2].startsWith('hora')?60:1);take(m);}
    if(explicitDate&&!date&&!warnings.length)warnings.push('Comprueba la fecha: no existe o falta un día concreto.');
    const chars=String(input).split('');for(const[a,b]of ranges)for(let i=a;i<b;i++)chars[i]=' ';
    const remainder=chars.join('').replace(/\s+/g,' ').replace(/\b(?:el|para|a|al|sobre|hacia)\s*([,.!?]|$)/ig,'$1').trim();
    return {date,time,explicitDate,ambiguous,rule,duration:Math.max(1,Math.min(480,duration)),warnings,remainder};
  }
  const views={'redes':'social','redes sociales':'social','tiempo en redes':'social','tiempo en redes sociales':'social','instagram':'social','tiktok':'social','pasen':'integrations','ipasen':'integrations','seneca':'integrations','iseneca':'integrations','perfil':'settings',grabaciones:'recordings',grabadora:'recordings',grabar:'recordings','grabar una clase':'recordings','grabar una reunion':'recordings',resumenes:'recordings',agenda:'agenda',tareas:'agenda',calendario:'calendar',hoy:'home',inicio:'home',captura:'capture',notas:'capture',biblioteca:'library',audio:'library',foco:'focus',herramientas:'tools',ajustes:'settings',privacidad:'privacy',calma:'calm',refugio:'calm',rutinas:'routines',rituales:'routines',energia:'wellbeing',sentidos:'wellbeing',conexiones:'integrations',guia:'guide',ayuda:'guide',canario:'assistant',asistente:'assistant',lechuza:'assistant',atenea:'assistant',nostos:'home',onemira:'c1',c1:'c1'};
  const toolNames={alarma:'alarm',alarmas:'alarm',desbloqueador:'micropaso',oraculo:'oracle','migas de pan':'breadcrumb','guardar contexto':'breadcrumb','puente de transicion':'transition','rompe bucles':'break','rompe-bucles':'break',escudos:'shields',correo:'email','modo ermitano':'hermit',ancla:'ground',interocepcion:'body',descanso:'reward',trituradora:'shred',sonidos:'sound','apagon visual':'refuge'};
  function stripPrefix(original){
    let s=original.trim().replace(/^[¿¡]+/,'');
    const patterns=[/^[¿¡\s]*(?:hola[ ,]*)?(?:(?:el )?canario|atenea|nostos|nóstos|lechuza|búho|buho)[,:\s]+/i,/^(?:por favor[, ]*|oye[, ]*)/i,/^(?:(?:me )?(?:puedes|podrías|podrias)|(?:quiero|quisiera|necesito|me gustaría|me gustaria)(?: que)?(?: me)?)\s+/i,/^(?:que|me)\s+/i];
    for(let i=0;i<3;i++)for(const rx of patterns)s=s.replace(rx,'');
    const verb=fold(s).match(/^(apuntarme|apuntes|apuntaras|anotarme|anotes|anotaras|pongas|ponerme|pusieras|anadas|anadieras|agregues|metas|recuerdes|recordarme|guardes|guardarme)\b/);
    if(verb){const canonical=/guard/.test(verb[1])?'guarda':/recuer|record/.test(verb[1])?'recuérdame':'añade';s=canonical+s.slice(verb[0].length);}
    return s.replace(/[, ]*por favor[.!?]*$/i,'').replace(/[?!]+$/,'').trim();
  }
  function parse(input,now=new Date(),forced=''){
    const original=String(input).trim().slice(0,3000),s=stripPrefix(original),p=fold(s).trim();
    if(!original)return {type:'unknown',text:original};
    const parts=original.split(/\n+|;\s*|\s+y tambien\s+|\s+y también\s+/i).filter(x=>x.trim());
    if(parts.length>1&&!forced)return {type:'batch',parts:parts.slice(0,10),overflow:parts.length>10};
    const t=temporal(s,now);
    const nav=p.replace(/^(?:abre|abrir|abrirme|muestra|muestrame|mostrar|ensename|ver|ve a|ir a|llevame a)\s+/,'').replace(/^(?:la|el|las|los|mi|mis)\s+/,'').replace(/[.!?]+$/,'');
    if(!forced&&/^(?:grabar (?:una |la )?(?:clase|reunion)|empezar a grabar|graba(?:r)?|quiero grabar)/.test(p))return {type:'navigate',view:'recordings'};
    if(!forced&&views[nav])return {type:'navigate',view:views[nav]};
    if(!forced&&toolNames[nav])return {type:'tool',tool:toolNames[nav]};
    if(!forced&&/^(?:que tengo|que hay|que me toca|que toca|que queda|dime que tengo|muestrame (?:mis )?(?:citas|tareas)|consulta (?:mi )?agenda|ver (?:mis )?citas)/.test(p))return {type:'list',...t};
    if(!forced&&/^(?:para|deten|silencia|apaga|quita) (?:todos )?(?:los )?(?:sonidos|audio|sonido)/.test(p))return {type:'silence'};
    if(!forced&&/^(?:pausa|pausar|deten|parar|continua|continuar|reanuda|reanudar) (?:el )?(?:temporizador|foco|sesion)/.test(p))return {type:'timer-control',operation:/continua|reanuda/.test(p)?'resume':'pause'};
    if(!forced&&/^(?:cancela|cancelar|quita|borra|desactiva) (?:la )?alarma\b/.test(p))return {type:'cancel-alarm'};
    if(!forced&&/^(?:pospon|posponer|aplaza|aplazar|pasa|pasar|mueve|mover|cambia|cambiar|reprograma|reprogramar)\b/.test(p))return {type:'manage',operation:'move',query:t.remainder.replace(/^\S+\s+(?:la tarea |la cita |la reunion |el evento )?/i,'').trim(),...t};
    if(!forced&&/^(?:borra|borrar|elimina|eliminar|quita|quitar|cancela|cancelar)\b/.test(p))return {type:'manage',operation:'delete',query:s.replace(/^\S+\s+(?:la tarea |la cita |el evento )?/i,'').trim()};
    if(!forced&&/^(?:he terminado|ya he terminado|he hecho|ya he hecho|completa|completar|termina|marca como (?:hecha|hecho|completada|completado))\b/.test(p))return {type:'manage',operation:'complete',query:s.replace(/^(?:ya )?(?:he terminado|he hecho|completa|completar|termina|marca como (?:hecha|hecho|completada|completado))\s+(?:la tarea |la cita )?/i,'').trim()};
    const timerLike=forced==='timer'||/\b(?:temporizador|cuenta atras|cronometro)\b/.test(p)||/^(?:concentrarme|concentrate|trabajar|foco|quiero concentrarme|pon foco)\b/.test(p);
    if(timerLike){
      const m=p.match(new RegExp('('+NUM+'(?: y media)?) (minutos?|horas?|segundos?)\\b'));
      const half=/media hora/.test(p);let minutes=half?30:m?number(m[1].replace(' y media',''))*(m[2].startsWith('hora')?60:m[2].startsWith('segundo')?1/60:1)+(/y media/.test(m[1])?30:0):null;
      return {type:'timer',minutes:minutes>=1&&minutes<=180?minutes:null};
    }
    const alarmLike=forced==='alarm'||/\balarma\b/.test(p)||/^(?:avisame|avisa|despiertame)\b/.test(p)||/^recuerdame (?:en|dentro de) /.test(p);
    if(alarmLike){
      const m=p.match(new RegExp('\\b(?:en|dentro de) ('+NUM+') (minutos?|horas?)\\b'));
      let data=t;
      if(m){const dt=new Date(now.getTime()+number(m[1])*(m[2].startsWith('hora')?3600000:60000));data={...t,date:C.iso(dt),time:pad(dt.getHours())+':'+pad(dt.getMinutes()),explicitDate:true,ambiguous:false,remainder:t.remainder.replace(new RegExp(m[0],'i'),'')};}
      if(data.time&&!data.explicitDate&&new Date(`${data.date}T${data.time}:00`)<=now)data.date=C.addDays(data.date,1);
      let title=data.remainder.replace(/^(?:pon(?:me)?|poner|crea|crear|activa|activar|programa|programar|configura)?\s*(?:una |la )?alarma\s*(?:para )?/i,'').replace(/^(?:avísame|avisame|avisa|despiértame|despiertame|recuérdame|recuerdame)\s*(?:que |para )?/i,'').replace(/^(?:en|dentro de) .+?(?:minutos?|horas?)\s*/i,'');
      return {type:'alarm',...data,title:title.trim()||'Recordatorio'};
    }
    const noteLike=forced==='note'||/^(?:nota|anota(?:me)?|anotar|escribe|escribir|apunta(?:me)?|apuntar|guarda|guardar|captura|capturar)\s+(?:una )?(?:nota|idea|contexto|miga)/.test(p)||/^nota\s*:/i.test(p)||/^(?:guarda|guardar|recuerda) (?:que |donde|dónde)/.test(p);
    const simpleNote=!forced&&/^(?:anota|nota|captura)\b/.test(p)&&!t.explicitDate&&!t.time&&!/\b(?:agenda|calendario|tarea|cita|reunion|tutoria)\b/.test(p);
    if(noteLike||simpleNote){let text=s.replace(/^(?:nota\s*:\s*|(?:anótame|anotame|anota|anotar|escribe|escribir|apúntame|apuntame|apunta|apuntar|guarda|guardar|captura|capturar|recuerda|nota)\s+(?:(?:una |la )?(?:nota|idea|miga de pan|contexto)(?: de escucha)?\s*[: ,]*\s*)?(?:que )?)/i,'');return {type:'note',text,kind:/contexto|miga|donde me quedo|donde estaba|estaba en/.test(p)?'context':/escucha/.test(p)?'audio':'idea'};}
    const taskLike=forced==='task'||t.explicitDate||!!t.time||/^(?:anade|anadir|agrega|agregar|crea|crear|creame|pon|ponme|poner|mete|meter|meteme|apunta|apuntame|apuntar|apuntarme|anota|anotame|anotar|anotarme|programa|programar|agenda|agendar|organiza|organizar|recuerdame|recordar|tengo|tengo que|debo|necesito|hay que|nueva tarea|tarea|cita|reunion|tutoria)\b/.test(p);
    if(taskLike){
      let title=t.remainder.replace(/^(?:(?:añade|añadir|agrega|agregar|crea|crear|créame|creame|pon|ponme|poner|mete|méteme|meteme|meter|apunta|apúntame|apuntame|apuntar|apuntarme|anota|anótame|anotame|anotar|anotarme|programa|programar|agenda|agendar|organiza|organizar|recuérdame|recuerdame|recordar)\s+(?:(?:en |a )?(?:la |mi |el )?(?:agenda|calendario)\s*)?(?:(?:una |la )?(?:tarea|cita|evento)\s*)?(?:que |para )?|(?:tengo que|debo|necesito|hay que)\s+|(?:tarea|nueva tarea)\s*[: ]\s*|tengo\s+(?:una |un )?)/i,'');
      title=title.replace(/\s+(?:en|a) (?:mi |la |el )?(?:agenda|calendario|lista de tareas)\b/ig,'').replace(/^(?:en|a) (?:mi |la |el )?(?:agenda|calendario)\s*/i,'').replace(/\s+en (?:la )?categoría\s+.+$/i,'').replace(/\s+/g,' ').replace(/^[,.:; ]+|[,.; ]+$/g,'').trim();
      const cat=/\b(?:asociacion|asperger)\b/.test(p)?'Asociación':/\b(?:medico|medica|dentista|psicologa|psicologo|hospital)\b/.test(p)?'Médicas':/\b(?:clase|clases|examen|examenes|tutoria|alumnado)\b/.test(p)?'Clases':/\b(?:familia|madre|padre|hijo|hija)\b/.test(p)?'Familia':/\b(?:proyecto|programar|codigo)\b/.test(p)?'Proyectos':'Personal';
      return {type:'task',...t,title,category:cat,count:12};
    }
    return {type:'unknown',text:original,...t};
  }
  function matches(tasks,query){
    const stop=new Set(['la','el','las','los','una','un','de','del','a','con','para','que','tarea','cita','por','favor','en']);
    const tokens=fold(query).split(/[^a-z0-9]+/).filter(w=>w&&!stop.has(w));
    if(!tokens.length)return [];
    return tasks.filter(t=>{const title=fold(t.title);return tokens.every(w=>title.includes(w));});
  }
  const api={parse,temporal,number,matches,fold};
  if(typeof module!=='undefined')module.exports=api;else root.NostosAssistant=api;
})(typeof globalThis!=='undefined'?globalThis:this);
