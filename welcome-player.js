/* Welcome video: native bundles use local files; only the single-file HTML uses blobs. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NostosWelcomePlayer = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';
  const VERSION = '3.4.0';
  function sourceURLs(environment) {
    const portable = environment?.NostosPortable;
    if (typeof portable?.asset === 'function') {
      return Promise.all([portable.asset('lesson-general.mp4'), portable.asset('lesson-general.vtt')]);
    }
    return ['./lesson-general.mp4?v=' + VERSION, './lesson-general.vtt?v=' + VERSION];
  }
  function create({video, button, status, environment, makeTrack}) {
    let prepared;
    let seekListener;
    let generation = 0;
    function fail() {
      button.textContent = 'Reintentar vídeo';
      status.textContent = 'No se ha podido reproducir el vídeo. Pulsa Reintentar. También puedes leer los capítulos o entrar en Nóstos.';
    }
    function prepare() {
      if (prepared) return prepared;
      prepared = Promise.resolve(sourceURLs(environment)).then(([src, captions]) => {
        if (video.getAttribute('src') !== src) {
          video.src = src;
          const track = makeTrack();
          track.kind = 'captions';
          track.srclang = 'es';
          track.label = 'Español';
          track.src = captions;
          track.default = true;
          video.replaceChildren(track);
          video.preload = 'metadata';
          video.load();
        }
      }).catch(error => {prepared = null; fail(); throw error;});
      return prepared;
    }
    function start(seconds) {
      const request = ++generation;
      let watchdog;
      button.disabled = true;
      button.textContent = 'Abriendo vídeo…';
      status.textContent = '';
      if (seekListener) video.removeEventListener('loadedmetadata', seekListener);
      const seek = () => {
        if (request === generation) video.currentTime = Math.max(0, Math.min(Number(seconds) || 0, Number.isFinite(video.duration) ? video.duration : 480));
      };
      if (video.error) video.load();
      if (video.readyState >= 1) seek();
      else {seekListener = seek; video.addEventListener('loadedmetadata', seek, {once:true});}
      // Start within the user's click. Waiting for metadata first can stall mobile WebViews.
      let playing;
      try {playing = video.play();} catch (error) {playing = Promise.reject(error);}
      return Promise.race([
        Promise.resolve(playing),
        new Promise((_, reject) => {watchdog = setTimeout(() => reject(new Error('Video timeout')), 15000);})
      ]).then(() => {
        if (request === generation) button.textContent = 'Reproducir desde el principio';
      }).catch(() => {if (request === generation) {video.pause(); fail();}}).finally(() => {
        clearTimeout(watchdog);
        if (request === generation) button.disabled = false;
      });
    }
    function play(seconds = 0) {
      if (video.getAttribute('src')) return start(seconds);
      return prepare().then(() => start(seconds)).catch(() => {button.disabled = false;});
    }
    video.addEventListener('error', fail);
    video.addEventListener('playing', () => {status.textContent = '';});
    return {prepare, play};
  }
  return {sourceURLs, create};
});
