// web_music.js — player de musica da versao web (usado por web_music.h).
// Le o .ogg do sistema de arquivos virtual do Emscripten e toca com <audio>.
Module.webMusic = (function () {
  var tracks = [], muted = false;
  function tryPlay(a) { var p = a.play(); if (p && p.catch) p.catch(function () {}); }
  var api = {
    load: function (path) {
      try {
        var data = FS.readFile(path);
        var url = URL.createObjectURL(new Blob([data], { type: 'audio/ogg' }));
        var a = new Audio(url);
        a.preload = 'auto'; a.muted = muted; a.volume = 0.7; a._want = false;
        tracks.push(a);
        return tracks.length - 1;
      } catch (e) { console.warn('[musica] nao carregou', path, e); return -1; }
    },
    loop: function (id, on) { if (tracks[id]) tracks[id].loop = !!on; },
    play: function (id) {
      var a = tracks[id]; if (!a || a._want) return;
      a._want = true; tryPlay(a);
    },
    stop: function (id) {
      var a = tracks[id]; if (!a || !a._want) return;
      a._want = false; a.pause(); a.currentTime = 0;
    },
    // chamados pela pagina (minecrush.html)
    setMuted: function (m) { muted = m; tracks.forEach(function (a) { a.muted = m; }); },
    resume: function () { tracks.forEach(function (a) { if (a._want && a.paused) tryPlay(a); }); },
    pauseAll: function () { tracks.forEach(function (a) { if (!a.paused) a.pause(); }); }
  };
  // O navegador so deixa tocar depois de um clique/tecla: tenta de novo no primeiro gesto.
  ['pointerdown', 'keydown', 'touchend'].forEach(function (t) {
    document.addEventListener(t, api.resume, { capture: true, passive: true });
  });
  return api;
})();
