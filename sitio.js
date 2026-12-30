/* Reproductor del montaje Mirada. Cada parte es un MP4 independiente. */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const parts = window.SitioFilm;
  const total = parts.at(-1).start + parts.at(-1).duration;
  const chapters = parts.flatMap(part => part.chapters.map(scene => ({
    ...scene, start: part.start + scene.time
  })));
  const movie = byId('movie'), box = byId('movieBox'), guideBox = byId('guideBox');
  const menu = byId('scene'), subs = byId('subs'), scrubber = byId('scrubFilm');
  const next = byId('nextFilm'), status = byId('filmStatus');
  const key = 'nostos_mirada_1';
  const anterior = byId('prevScene'), siguiente = byId('nextScene');
  const indiceEscena = () => Math.max(0, chapters.filter(c=>c.start<=position+.02).length-1);
  function cambiarEscena(paso) {
    const destino=chapters[indiceEscena()+paso];
    if(destino) {scrubbing=false;playAt(destino.start);}
  }
  anterior.onclick=()=>cambiarEscena(-1);
  siguiente.onclick=()=>cambiarEscena(1);
  const clock = n => [Math.floor(n/60),Math.floor(n%60)].map(x=>String(x).padStart(2,'0')).join(':');
  let index = -1, position = 0, generation = 0, scrubbing = false, savedAt = -1;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    if(saved.time > 0 && saved.time < total) position = Number(saved.time);
    if(['es','en','off'].includes(saved.subs)) subs.value = saved.subs;
    movie.muted = !!saved.muted;
  } catch {}
  function save() {
    try {
      localStorage.setItem(key,JSON.stringify({time:position,subs:subs.value,muted:movie.muted}));
    } catch {}
    document.querySelector('[data-film] span').textContent =
      position >= 2 ? 'Continuar · ' + clock(position) : 'Ver el corto';
  }
  function applySubs() {
    for(const track of movie.textTracks) track.mode = track.language === subs.value ? 'showing' : 'disabled';
  }
  function refresh() {
    if(scrubbing) return;
    byId('elapsed').textContent = clock(position);
    scrubber.value = Math.floor(position);
    scrubber.setAttribute('aria-valuetext',clock(position)+' de 13:29');
    const escena=indiceEscena(), chapter=chapters[escena];
    anterior.disabled=escena===0;
    siguiente.disabled=escena===chapters.length-1;
    if(document.activeElement !== menu) menu.value = String(chapter.start);
  }
  function retry(message) {
    status.textContent = message;
    next.hidden = false;
  }
  // Se reúnen los dos bloques originales sin recodificar el vídeo o el audio.
  let secondURL, preparing;
  function prepareSecond() {
    if (!preparing) {
      preparing = Promise.all([6480000, 6529316].map(async (size, n) => {
        const response = await fetch('./cine/parte-2.mp4.part' + n);
        if (!response.ok) throw new Error('No se pudo cargar el vídeo');
        const data = await response.blob();
        if (data.size !== size) throw new Error('Vídeo incompleto');
        return data;
      })).then(chunks => {
        secondURL = URL.createObjectURL(new Blob(chunks, {type:'video/mp4'}));
      }).catch(error => { preparing = null; throw error; });
    }
    return preparing;
  }
  async function playAt(seconds) {
    const token = ++generation;
    position = Math.max(0, Math.min(total-0.1, seconds));
    const part = parts.filter(p => p.start <= position).at(-1);
    const offset = position - part.start;
    next.hidden = true;
    status.textContent = '';
    refresh();
    movie.onloadedmetadata = null;
    if (part.part === 2 && !secondURL) {
      index = -1;
      movie.pause();
      status.textContent = 'Cargando la segunda parte…';
      try { await prepareSecond(); }
      catch {
        if (token === generation && box.open) retry('No se pudo descargar esta escena. Pulsa Continuar para reintentar.');
        return;
      }
      if (token !== generation || !box.open) return;
      status.textContent = '';
    }
    const seek = () => {
      if(token !== generation) return;
      movie.currentTime = offset;
      applySubs();
    };
    if(index !== part.part || movie.error) {
      index = part.part;
      movie.replaceChildren();
      for(const lang of ['es','en']) {
        const track = document.createElement('track');
        track.kind = 'subtitles';
        track.srclang = lang;
        track.label = lang === 'es' ? 'Español' : 'English';
        track.default = lang === subs.value;
        track.src = './cine/parte-' + index + (lang === 'es' ? '' : '.en') + '.vtt';
        movie.append(track);
      }
      movie.onloadedmetadata = seek;
      movie.src = index === 2 ? secondURL : './cine/parte-' + index + '.mp4';
    } else if(movie.readyState) seek();
    else movie.onloadedmetadata = seek;
    movie.play().catch(() => {
      if(token === generation && box.open) retry('Pulsa Continuar para reproducir esta escena.');
    });
  }
  function pauseOthers() {
    window.speechSynthesis?.cancel();
    document.querySelectorAll('audio,video').forEach(el => el.pause());
  }
  function show(start = position) {
    pauseOthers();
    if(!box.open) box.showModal();
    box.scrollTop = 0;
    if(document.body.classList.contains('calm-mode')) {
      movie.muted = true;
      if(subs.value === 'off') subs.value = 'es';
    }
    updateVolume();
    playAt(start);
  }
  function guide() {
    pauseOthers();
    guideBox.showModal();
    guideBox.scrollTop = 0;
    byId('welcomeVideo').muted = document.body.classList.contains('calm-mode');
    byId('loadWelcomeVideo').click();
  }
  function updateVolume() {
    byId('muteFilm').textContent = movie.muted ? 'Activar sonido' : 'Silenciar';
  }
  movie.addEventListener('timeupdate',()=>{
    if(!box.open || !movie.readyState || movie.seeking || index<1 || movie.ended) return;
    if (index === 1 && movie.duration - movie.currentTime < 20 && !preparing) {
      prepareSecond().catch(() => { /* Se reintenta al cambiar de parte. */ });
    }
    position = parts[index-1].start + movie.currentTime;
    refresh();
    if(Math.abs(savedAt-position) >= 1) { savedAt = position; save(); }
  });
  movie.addEventListener('ended',()=>{
    if(!box.open) return;
    if(index < 1) return;
    if(index < parts.length) playAt(parts[index].start);
    else {
      position = 0;
      save();
      refresh();
      status.textContent = 'Fin del corto. Gracias por hacerle sitio a Alejandro.';
    }
  });
  movie.addEventListener('playing',()=>{next.hidden = true;status.textContent = '';});
  movie.addEventListener('error',()=>{
    if(box.open) retry('No se pudo cargar esta parte. Comprueba la conexión o lee el texto del corto.');
  });
  movie.addEventListener('volumechange',updateVolume);
  box.addEventListener('close',()=>{generation++;scrubbing=false;movie.pause();save();});
  guideBox.addEventListener('close',()=>byId('welcomeVideo').pause());
  window.addEventListener('pagehide',()=>{if(box.open)save();});
  byId('fromStart').onclick = () => playAt(0);
  next.onclick = () => playAt(position);
  byId('muteFilm').onclick = () => {movie.muted = !movie.muted;save();};
  scrubber.oninput = () => {scrubbing=true;byId('elapsed').textContent=clock(+scrubber.value);};
  scrubber.onchange = () => {scrubbing=false;playAt(+scrubber.value);};
  scrubber.addEventListener('pointercancel',()=>{scrubbing=false;refresh();});
  menu.onchange = () => playAt(+menu.value);
  subs.onchange = () => {applySubs();save();};
  const cues = parts.flatMap(p=>p.text.map(([t,s])=>[p.start+t,s]));
  chapters.forEach((c,i)=>{
    menu.add(new Option(clock(c.start)+' · '+c.title,String(c.start)));
    const block=document.createElement('section');
    const jump=document.createElement('button');
    jump.className='secondary small';
    jump.textContent=clock(c.start)+' · '+c.title;
    jump.onclick=()=>{box.scrollTop=0;playAt(c.start);};
    const paragraph=document.createElement('p');
    paragraph.textContent=cues.filter(([t])=>t>=c.start && t<(chapters[i+1]?.start??total)).map(([,s])=>s).join(' ');
    block.append(jump,paragraph);
    byId('scriptText').append(block);
  });
  document.querySelectorAll('[data-dismiss]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  document.querySelector('[data-film]').onclick=()=>show();
  byId('openGuide').onclick=guide;
  window.Sitio={show,guide};
  refresh();
  save();
})();
