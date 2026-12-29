/* Local recorder, IndexedDB audio storage and on-device transcription. */
(() => {
 'use strict';
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const B=(label,action,id='')=>`<button class="secondary small" data-record="${action}" data-id="${E(id)}">${E(label)}</button>`;
 let dictationStop=null;
 let hooks={},dbPromise,items=[],selected='',stream=null,recorder=null,active=null,pieces=[],partTimer=null,started=0,keepGoing=false,worker=null,waitJob=null,busy=false,progress='',urls=[],wakeLock=null;
 function db(){return dbPromise||=(new Promise((resolve,reject)=>{const req=indexedDB.open('nostos_recordings_v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('sessions',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);}));}
 async function transaction(mode,fn){const conn=await db();return new Promise((resolve,reject)=>{const tx=conn.transaction('sessions',mode);let result;const req=fn(tx.objectStore('sessions'));if(req)req.onsuccess=()=>{result=req.result;};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Guardado cancelado'));});}
 const save=entry=>transaction('readwrite',s=>s.put(entry));
 async function refresh(){items=(await transaction('readonly',s=>s.getAll())).sort((a,b)=>b.created.localeCompare(a.created));draw();}
 function notify(text){hooks.toast?.(text);}
 function draw(){const el=document.getElementById('recordingWorkspace');if(el)el.innerHTML=workspace();}
 function releaseURLs(){for(const u of urls)URL.revokeObjectURL(u);urls=[];}
 function workspace(){
  releaseURLs();const entry=items.find(x=>x.id===selected),recording=!!active;
  let body=`<section class="card mb"><h2>1. Grabar o importar</h2><p class="muted text-small">Avisa a las personas que participan antes de grabar. Mantén Nóstos abierta: si la ocultas o bloqueas la pantalla, la grabación se detiene y se guarda. Se divide en partes de tres minutos para facilitar el procesamiento.</p>${recording?`<p class="notice" role="status">● Grabando: ${E(active.title)}. Se han guardado ${active.parts.length} partes.</p>${B('Detener y guardar','stop')}`:`<label class="field"><span>Nombre de la clase o reunión</span><input id="recordingTitle" maxlength="160" placeholder="Por ejemplo: Reunión de la asociación"></label><div class="row">${B('Empezar grabación','start')}${B('Importar audio','import-audio')}<input id="recordingImport" type="file" accept="audio/*" hidden>${B('Nueva nota de reunión','new-text')}</div>`}<p class="tiny muted mt">Audio y texto quedan en este dispositivo. Los audios no se incluyen en la copia general de Agenda: expórtalos desde aquí. Máximo 90 minutos por sesión; para importar, usa archivos de hasta 15 MB y fragmentos de hasta 10 minutos.</p></section>`;
  body+=`<section class="card mb"><h2>Tus grabaciones</h2>${items.length?`<div class="stack">${items.map(x=>B(`${x.title} · ${x.parts.length} partes · ${new Date(x.created).toLocaleDateString('es-ES')}`,'select',x.id)).join('')}</div>`:'<p class="muted">Todavía no hay grabaciones. Puedes grabar, importar audio o empezar con texto.</p>'}</section>`;
  if(!entry)return body;
  body+=`<section class="card"><h2>${E(entry.title)}</h2><h3>2. Escuchar y transcribir</h3><div class="stack">${entry.parts.map((p,i)=>{const u=URL.createObjectURL(p.blob);urls.push(u);return `<div><label>Parte ${i+1}</label><audio controls preload="none" class="media-file" src="${u}"></audio>${B('Exportar audio '+(i+1),'export-audio',String(i))}${B('Transcribir parte '+(i+1),'transcribe',String(i))}</div>`;}).join('')}</div><div class="row mt">${B('Preparar motor sin conexión','prepare')}${busy?B('Cancelar transcripción','cancel'):''}</div><p id="recordingProgress" class="notice mt" role="status">${E(progress||'Transcripción local con Whisper Tiny. Puede tardar y cometer errores. Revisa nombres, cifras y fechas. En la web, prepara el motor una vez con conexión; en el APK está incluido.')}</p><h3 class="mt">3. Revisar el texto</h3><label for="recordingTranscript">Transcripción editable</label><textarea id="recordingTranscript" maxlength="200000" style="min-height:220px">${E(entry.transcript||'')}</textarea><div class="row mt">${B('Guardar texto','save-text')}${B('Generar resumen y esquema','analyze')}${B('Exportar texto y resumen','export-text')}${B('Guardar resumen en Captura','save-note')}</div><p class="tiny muted mt">El resumen selecciona frases del texto. El esquema las agrupa por palabras relevantes. No es una IA conversacional: no inventa conclusiones ni verifica la transcripción.</p>${analysisHTML(entry)}<div class="row mt">${B('Eliminar esta grabación','delete-request')}</div></section>`;
  return body;
 }
 function analysisHTML(entry){const a=entry.analysis;if(!a)return '';return `<h3 class="mt">Resumen · frases del texto</h3><ul>${a.summary.map(s=>`<li>${E(s)}</li>`).join('')}</ul><h3>Esquema por temas</h3>${a.outline.map(o=>`<details><summary>${E(o.topic)}</summary><div><ul>${o.sentences.map(s=>`<li>${E(s)}</li>`).join('')}</ul></div></details>`).join('')}<h3 class="mt">Posibles acciones · revisar</h3>${a.actions.length?a.actions.map((x,i)=>`<div class="notice mb"><p>${E(x)}</p>${B('Revisar como tarea','to-task',String(i))}</div>`).join(''):'<p>No se han detectado frases de acción. Puedes crear tareas con el canario.</p>'}`;}
 async function newEntry(title){const item={id:crypto.randomUUID(),title:title.trim()||'Clase o reunión',created:new Date().toISOString(),parts:[],transcript:'',analysis:null};await save(item);selected=item.id;await refresh();return item;}
 async function acquireWake(){try{if(window.NostosAndroid)window.NostosAndroid.call('wake',{enabled:true});else wakeLock=await navigator.wakeLock?.request('screen');}catch{}}
 function releaseWake(){try{if(window.NostosAndroid)window.NostosAndroid.call('wake',{enabled:false});wakeLock?.release();}catch{}wakeLock=null;}
 async function start(){
  if(active)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){notify('La grabación no está disponible aquí. Puedes importar audio o pegar texto.');return;}
  const title=document.getElementById('recordingTitle')?.value||'Clase o reunión';
  try{stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true},video:false});active=await newEntry(title);started=Date.now();keepGoing=true;await acquireWake();recordPart();draw();}
  catch{stream?.getTracks().forEach(t=>t.stop());stream=null;active=null;notify('No se pudo iniciar o guardar la grabación. Revisa el permiso de micrófono y el espacio disponible.');}
 }
 function recordPart(){
  pieces=[];const mime=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x));recorder=new MediaRecorder(stream,{...(mime?{mimeType:mime}:{}),audioBitsPerSecond:48000});
  const actualMime=recorder.mimeType;
  recorder.ondataavailable=e=>{if(e.data.size)pieces.push(e.data);};
  recorder.onerror=()=>{keepGoing=false;notify('La grabación se ha interrumpido. Se conservarán las partes que pudieron guardarse.');};
  recorder.onstop=async()=>{
   clearTimeout(partTimer);
   try{const draft=document.getElementById('recordingTranscript');if(draft&&selected===active.id)active.transcript=draft.value;const blob=new Blob(pieces,{type:actualMime});if(blob.size){active.parts.push({blob,mime:actualMime});await save(active);}if(keepGoing&&Date.now()-started<90*60000){recordPart();}else{stream?.getTracks().forEach(t=>t.stop());stream=null;active=null;recorder=null;releaseWake();notify('Grabación guardada en este dispositivo.');}await refresh();}
   catch{keepGoing=false;stream?.getTracks().forEach(t=>t.stop());stream=null;releaseWake();notify('No se ha podido guardar esta parte. El almacenamiento puede estar lleno. Exporta las partes ya guardadas.');active=null;recorder=null;}
  };
  recorder.start(1000);partTimer=setTimeout(()=>{if(recorder?.state==='recording')recorder.stop();},180000);
 }
 function stop(){keepGoing=false;clearTimeout(partTimer);if(recorder&&recorder.state!=='inactive')recorder.stop();}
 function setProgress(text){progress=text;const el=document.getElementById('recordingProgress');if(el)el.textContent=text;}
 function job(data){
  if(waitJob)return Promise.reject(Error('Espera a que termine la operación actual.'));
  if(!worker){worker=new Worker(new URL('./local-transcriber.js',location.href),{type:'module'});worker.onmessage=e=>{const d=e.data;if(d.type==='progress'){setProgress(d.text);return;}const cb=waitJob;waitJob=null;if(!cb)return;if(d.type==='error')cb.reject(Error(d.message));else cb.resolve(d);};worker.onerror=()=>{const cb=waitJob;waitJob=null;worker?.terminate();worker=null;cb?.reject(Error('El motor no pudo iniciarse. Conserva el audio y prueba en un dispositivo con más memoria.'));};}
  return new Promise((resolve,reject)=>{waitJob={resolve,reject};worker.postMessage(data,data.audio?[data.audio.buffer]:[]);});
 }
 async function getAudio(blob){
  const ctx=new AudioContext();let audio;
  try{audio=await ctx.decodeAudioData(await blob.arrayBuffer());}finally{await ctx.close();}
  if(audio.duration>600)throw Error('Este archivo supera diez minutos. Divide el audio en fragmentos más cortos antes de transcribir.');
  const off=new OfflineAudioContext(1,Math.ceil(audio.duration*16000),16000),source=off.createBufferSource();source.buffer=audio;source.connect(off.destination);source.start();const res=await off.startRendering();return res.getChannelData(0);
 }
 async function transcribe(index){
  if(busy){notify('Hay una transcripción en marcha.');return;}
  const entry=items.find(x=>x.id===selected);if(!entry?.parts[index])return;
  await saveDraft();busy=true;setProgress('Preparando audio y motor local…');draw();
  try{const audio=await getAudio(entry.parts[index].blob);const result=await job({type:'transcribe',audio});await saveDraft();const latest=await transaction('readonly',s=>s.get(entry.id));if(!latest)return;latest.transcript=(latest.transcript?latest.transcript+'\n\n':'')+'[Parte '+(index+1)+']\n'+result.text;latest.analysis=null;await save(latest);setProgress('Transcripción añadida. Revisa el texto antes de generar el resumen.');}
  catch(err){setProgress(err.message);}finally{busy=false;await refresh();}
 }
 async function saveDraft(){const entry=items.find(x=>x.id===selected),field=document.getElementById('recordingTranscript');if(entry&&field){entry.transcript=field.value;if(entry.analysis?.source!==field.value)entry.analysis=null;await save(entry);}return entry;}
 async function prepare(){if(busy)return;await saveDraft();busy=true;setProgress('Preparando el motor local. En la web requiere conexión la primera vez.');draw();try{await job({type:'prepare'});setProgress('Motor listo. La transcripción se calcula en este dispositivo.');}catch(e){setProgress(e.message);}finally{busy=false;draw();}}
 function report(entry){const a=entry.analysis;return [entry.title,'TRANSCRIPCIÓN (revisar)\n'+entry.transcript,a?'RESUMEN EXTRACTIVO\n'+a.summary.map(s=>'• '+s).join('\n'):'',a?'ESQUEMA\n'+a.outline.map(o=>o.topic+'\n'+o.sentences.map(s=>'  • '+s).join('\n')).join('\n\n'):''].filter(Boolean).join('\n\n');}
 async function action(name,id){
  if(name==='start')return start();if(name==='stop')return stop();
  if(name==='select'){await saveDraft();selected=id;progress='';draw();return;}
  if(name==='new-text'){await newEntry(document.getElementById('recordingTitle')?.value||'Nota de reunión');return;}
  if(name==='import-audio'){document.getElementById('recordingImport').click();return;}
  if(name==='prepare')return prepare();if(name==='transcribe')return transcribe(Number(id));
  if(name==='cancel'){worker?.terminate();worker=null;const cb=waitJob;waitJob=null;cb?.reject(Error('Transcripción cancelada. El audio guardado se conserva.'));busy=false;setProgress('Operación cancelada.');draw();return;}
  const entry=items.find(x=>x.id===selected);if(!entry)return;
  if(name==='save-text'){await saveDraft();notify('Texto guardado.');return;}
  if(name==='analyze'){await saveDraft();if(!entry.transcript.trim()){notify('Transcribe el audio o pega un texto antes.');return;}entry.analysis={...NostosRecordingCore.analyze(entry.transcript),source:entry.transcript};await save(entry);await refresh();return;}
  if(name==='export-text'){await saveDraft();hooks.download('Nostos_reunion.txt',report(entry),'text/plain');return;}
  if(name==='save-note'){await saveDraft();hooks.saveNote(report(entry));return;}
  if(name==='to-task'){hooks.task(entry.analysis.actions[Number(id)]);return;}
  if(name==='export-audio'){const p=entry.parts[Number(id)];if(p){const ext=p.mime.includes('mp4')?'m4a':p.mime.includes('ogg')?'ogg':'webm';hooks.download('Nostos_audio_'+(Number(id)+1)+'.'+ext,p.blob,p.mime.split(';')[0]);}return;}
  if(name==='delete-request'){
    hooks.confirmDelete(entry.title,async()=>{if(active?.id===entry.id){notify('Detén la grabación antes de eliminarla.');return;}if(busy){notify('Cancela la transcripción antes de eliminar.');return;}await transaction('readwrite',s=>s.delete(entry.id));selected='';await refresh();});return;
  }
 }
 async function dictateLocal(target){
  if(active||busy){notify('Detén la grabación o espera a la transcripción antes de dictar.');return;}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){notify('Puedes escribir. El micrófono no está disponible aquí.');return;}
  let mic=null,rec=null,timer,bar=document.createElement('div'),cancelled=false;
  bar.className='notice mt';bar.setAttribute('role','status');
  const input=document.getElementById(target);if(!input)return;
  const host=input.closest('dialog')?.querySelector('#dialogContent')||input.parentElement;
  host.append(bar);busy=true;
  function text(message){bar.textContent=message;}
  try{
   text('Preparando dictado local…');mic=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true},video:false});
   const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x));
   rec=new MediaRecorder(mic,{...(type?{mimeType:type}:{}),audioBitsPerSecond:48000});const chunks=[];
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   const finished=new Promise((resolve,reject)=>{rec.onstop=resolve;rec.onerror=()=>reject(Error('No se pudo grabar el dictado.'));});
   bar.innerHTML='<p>Escuchando aquí. Máximo 15 segundos.</p><button type="button" class="secondary small">Terminar de hablar</button> <button type="button" class="quiet small">Cancelar</button>';
   const buttons=bar.querySelectorAll('button');buttons[0].onclick=()=>{if(rec.state!=='inactive')rec.stop();};buttons[1].onclick=()=>{cancelled=true;if(rec.state!=='inactive')rec.stop();};
   dictationStop=()=>{cancelled=true;if(rec.state!=='inactive')rec.stop();};rec.start();timer=setTimeout(()=>{if(rec.state!=='inactive')rec.stop();},15000);await finished;clearTimeout(timer);mic.getTracks().forEach(t=>t.stop());mic=null;
   if(cancelled){text('Dictado cancelado.');return;}
   text('Transcribiendo en este dispositivo. Puede tardar; el audio no se envía.');
   const audio=await getAudio(new Blob(chunks,{type:rec.mimeType})),result=await job({type:'transcribe',audio});
   const field=document.getElementById(target);if(field){field.value=(field.value.trim()?field.value.trim()+' ':'')+result.text.trim();field.focus();text('Dictado añadido. Revisa el texto antes de continuar.');}else text('El campo se ha cerrado. No se ha guardado el dictado.');
  }catch(e){text('No se pudo completar el dictado local. Puedes escribir.');notify('Dictado local no disponible: '+e.message);}
  finally{dictationStop=null;clearTimeout(timer);mic?.getTracks().forEach(t=>t.stop());busy=false;}
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-record]');if(b){e.preventDefault();action(b.dataset.record,b.dataset.id||'').catch(err=>notify('No se pudo completar: '+err.message));}});
 document.addEventListener('change',async e=>{if(e.target.id!=='recordingImport')return;const f=e.target.files[0];if(!f)return;if(f.size>15000000){notify('El audio supera 15 MB. Importa un fragmento más corto.');return;}try{const item=await newEntry(f.name.replace(/\.[^.]+$/,''));item.parts.push({blob:f,mime:f.type||'audio/webm'});await save(item);await refresh();}catch{notify('No se pudo guardar el audio. Comprueba el espacio disponible.');}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(active)stop();dictationStop?.();}});
 addEventListener('beforeunload',e=>{if(active||busy){e.preventDefault();e.returnValue='';}});
 window.NostosRecording={cancelDictation(){dictationStop?.();},dictate:dictateLocal,init(h){hooks=h;},render(){refresh().catch(()=>notify('El almacenamiento de grabaciones no está disponible. Usa un navegador normal o la app.'));return '<div id="recordingWorkspace">'+workspace()+'</div>';}};
})();
