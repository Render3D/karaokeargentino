/* ═══════════════════════════════════════════════════
   KaraoKÉ — app.js
   Todas las interacciones del sitio
═══════════════════════════════════════════════════ */

/* ── CONFIG ─── Personalizá estos valores ── */
const CFG = {
  YT_API_KEY:  'AIzaSyBl2x1k_l61pKtzM-90_pP5zABTSDSVReM',           // YouTube Data API v3
  WA_NUMBER:   '5491100000000',        // Tu número (ej: 5491155667788)
  WA_NAME:     'KaraoKÉ',
};

/* ══════════════════════════════════════════
     DATOS
  ══════════════════════════════════════════ */
  const DEMO_SONGS = [
    { id:'dQw4w9WgXcQ', title:'Never Gonna Give You Up',      artist:'Rick Astley',               dur:'3:32', thumb:'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
    { id:'hTWKbfoikeg', title:'Somebody That I Used to Know', artist:'Gotye ft. Kimbra',           dur:'4:04', thumb:'https://img.youtube.com/vi/hTWKbfoikeg/mqdefault.jpg' },
    { id:'OPf0YbXqDm0', title:'Uptown Funk',                  artist:'Bruno Mars',                 dur:'4:30', thumb:'https://img.youtube.com/vi/OPf0YbXqDm0/mqdefault.jpg' },
    { id:'09R8_2nJtjg', title:'Sugar',                        artist:'Maroon 5',                   dur:'3:55', thumb:'https://img.youtube.com/vi/09R8_2nJtjg/mqdefault.jpg' },
    { id:'kXYiU_JCYtU', title:'Numb',                         artist:'Linkin Park',                dur:'3:07', thumb:'https://img.youtube.com/vi/kXYiU_JCYtU/mqdefault.jpg' },
    { id:'RgKAFK5djSk', title:'See You Again',                artist:'Wiz Khalifa',                dur:'3:50', thumb:'https://img.youtube.com/vi/RgKAFK5djSk/mqdefault.jpg' },
    { id:'JGwWNGJdvx8', title:'Shape of You',                 artist:'Ed Sheeran',                 dur:'3:53', thumb:'https://img.youtube.com/vi/JGwWNGJdvx8/mqdefault.jpg' },
    { id:'fRh_vgS2dFE', title:'Sorry',                        artist:'Justin Bieber',              dur:'3:20', thumb:'https://img.youtube.com/vi/fRh_vgS2dFE/mqdefault.jpg' },
    { id:'YqeW9_5kURI', title:'Let Her Go',                   artist:'Passenger',                  dur:'4:14', thumb:'https://img.youtube.com/vi/YqeW9_5kURI/mqdefault.jpg' },
    { id:'L0MK7qz13bU', title:'Shallow',                      artist:'Lady Gaga & Bradley Cooper', dur:'3:36', thumb:'https://img.youtube.com/vi/L0MK7qz13bU/mqdefault.jpg' },
    { id:'PT2_F-1esPk', title:'Thinking Out Loud',            artist:'Ed Sheeran',                 dur:'4:41', thumb:'https://img.youtube.com/vi/PT2_F-1esPk/mqdefault.jpg' },
    { id:'bESGLojNYSo', title:'Stay With Me',                 artist:'Sam Smith',                  dur:'2:52', thumb:'https://img.youtube.com/vi/bESGLojNYSo/mqdefault.jpg' },
  ];

  /* Letras de demo — en producción conectá lrclib.net */
  const DEMO_LYRICS = [
    { t:0,  txt:'🎤 Modo karaoke activado' },
    { t:3,  txt:'La letra aparece aquí sincronizada' },
    { t:7,  txt:'con el tiempo real del video' },
    { t:12, txt:'── ♫ ──' },
    { t:16, txt:'Seguí el ritmo y cantá' },
    { t:21, txt:'que el karaoke es de todos' },
    { t:26, txt:'── ♫ ──' },
    { t:30, txt:'¡Qué voz que tenés!' },
    { t:35, txt:'¡Dale con todo! 🎶' },
    { t:40, txt:'── ♫ ──' },
    { t:44, txt:'Seguí cantando...' },
    { t:48, txt:'🎵 🎵 🎵' },
  ];

  const PRODUCTS = [
    { id:1,  name:'Guitarra Eléctrica Stratocaster', cat:'guitarras', price:185000, old:220000, emoji:'🎸', grad:'#0d1e30,#071018', badge:'Más vendido', bt:'gold', desc:'Cuerpo de aliso, mástil de arce, 3 micrófonos single coil.' },
    { id:2,  name:'Teclado MIDI 61 Teclas',          cat:'teclados',  price:142000, old:null,   emoji:'🎹', grad:'#0a1e0a,#041004', badge:'Nuevo',       bt:'green',desc:'61 teclas sensitivas, USB-MIDI, incluye software DAW.' },
    { id:3,  name:'Batería Acústica 5 Piezas',       cat:'bateria',   price:320000, old:380000, emoji:'🥁', grad:'#2a1808,#110900', badge:'-16%',        bt:'red', desc:'Kit completo, platillos hi-hat, ride y crash. Abedul macizo.' },
    { id:4,  name:'Bajo Eléctrico Jazz Bass',         cat:'guitarras', price:165000, old:null,   emoji:'🎸', grad:'#0a1525,#040a14', badge:null,          bt:null,  desc:'4 cuerdas, pastillas jazz bass. Perfecto para funk y soul.' },
    { id:5,  name:'Trompeta Lacada en Dorado',        cat:'viento',    price:98000,  old:115000, emoji:'🎺', grad:'#28200a,#100c04', badge:'-15%',        bt:'gold',desc:'Latón lacado, 3 válvulas, incluye estuche y boquilla.' },
    { id:6,  name:'Violín 4/4 para Principiantes',   cat:'cuerdas',   price:74000,  old:null,   emoji:'🎻', grad:'#180a24,#0a0410', badge:'Nuevo',       bt:'green',desc:'Madera maciza, barniz brillante, incluye arco y estuche.' },
    { id:7,  name:'Micrófono Condensador XLR',        cat:'accesorios',price:56000,  old:68000,  emoji:'🎙️', grad:'#0a0a18,#040408', badge:'-18%',        bt:'red', desc:'Patrón cardioide, 20Hz–20kHz. Ideal para grabación vocal.' },
    { id:8,  name:'Piano Digital 88 Teclas',          cat:'teclados',  price:495000, old:null,   emoji:'🎹', grad:'#0a0a0a,#040404', badge:'Premium',     bt:'gold',desc:'Acción martillo graduada, 256 voces de polifonía.' },
    { id:9,  name:'Flauta Traversa de Estudiante',    cat:'viento',    price:45000,  old:null,   emoji:'🎵', grad:'#141e08,#080e04', badge:null,          bt:null,  desc:'Cuerpo niquelado, llaves plateadas, incluye estuche.' },
    { id:10, name:'Ukulele Soprano de Caoba',         cat:'cuerdas',   price:38000,  old:42000,  emoji:'🪕', grad:'#281808,#100904', badge:'-10%',        bt:'red', desc:'Caoba maciza, incluye funda acolchada y púas.' },
    { id:11, name:'Amplificador de Guitarra 30W',     cat:'accesorios',price:87000,  old:null,   emoji:'🔊', grad:'#180a0a,#0a0404', badge:null,          bt:null,  desc:'30W RMS, canal limpio y drive, reverb incorporado.' },
    { id:12, name:'Guitarra Acústica Dreadnought',    cat:'guitarras', price:118000, old:135000, emoji:'🎸', grad:'#1e1408,#0e0a04', badge:'-13%',        bt:'red', desc:'Tapa de abeto, aros de caoba, incluye cejilla y cuerdas.' },
  ];

  const DEMO_ROOMS = [
    { id:'ROCK99', name:'Rockeros de Palermo',  song:'Bohemian Rhapsody — Queen',      avs:['🧑','👩','🧔'], members:['Ricki','Sofi','Nacho'], total:3, max:8  },
    { id:'POP23',  name:'Pop Party 🎉',          song:'Blinding Lights — The Weeknd',   avs:['👧','👦'],       members:['Juli','Nico'],          total:2, max:6  },
    { id:'LAT88',  name:'Latino Mix 🔥',         song:'Tití Me Preguntó — Bad Bunny',   avs:['💃','🕺','👩','🧑'], members:['Caro','Tomi','Flor','Mati'], total:4, max:10 },
    { id:'JZZZ1',  name:'Jazz & Blues Lounge',   song:'Summertime — Ella Fitzgerald',   avs:['🎩'],            members:['Charly'],               total:1, max:4  },
  ];

  /* ══════════════════════════════════════════
     ESTADO
  ══════════════════════════════════════════ */
  let cart        = JSON.parse(localStorage.getItem('kk_cart')  || '[]');
  let rooms       = JSON.parse(localStorage.getItem('kk_rooms') || 'null') || DEMO_ROOMS;
  let currentSong = null;
  let songsPool   = [...DEMO_SONGS];
  let activeRoom  = null;   // sala en la que está el usuario
  let currentUser = null;   // apodo del usuario en sala

  // YouTube
  let ytPlayer    = null;
  let ytReady     = false;
  let lyricTimer  = null;
  let playerTimer = null;

  /* ══════════════════════════════════════════
     HELPERS
  ══════════════════════════════════════════ */
  const $  = id  => document.getElementById(id);
  const $$ = sel => document.querySelectorAll(sel);

  const fmtPrice = n => '$' + n.toLocaleString('es-AR');
  const fmtTime  = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  const parseDur = str => { if(!str)return 210; const[m,s]=str.split(':').map(Number); return m*60+(s||0); };
  const saveCart  = () => localStorage.setItem('kk_cart',  JSON.stringify(cart));
  const saveRooms = () => localStorage.setItem('kk_rooms', JSON.stringify(rooms));
  const escHtml   = str => String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

  function toast(icon, msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast__i">${icon}</span><span>${msg}</span>`;
    $('toast-box').appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }

  /* ══════════════════════════════════════════
     NAVBAR
  ══════════════════════════════════════════ */
  function initNav() {
    window.addEventListener('scroll', () => {
      $('nav').classList.toggle('nav--scrolled', window.scrollY > 10);
    }, { passive:true });
    $('burger-btn').addEventListener('click', () => $('nav-links').classList.toggle('open'));
    $$('.nav__link').forEach(l => l.addEventListener('click', () => $('nav-links').classList.remove('open')));
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          $$('.nav__link').forEach(l => l.classList.remove('active'));
          const lnk = document.querySelector(`.nav__link[href="#${e.target.id}"]`);
          if (lnk) lnk.classList.add('active');
        }
      });
    }, { threshold: 0.45 });
    ['inicio','karaoke','tienda'].forEach(id => { const el=$(id); if(el) obs.observe(el); });
  }

  /* ══════════════════════════════════════════
     HERO EQ
  ══════════════════════════════════════════ */
  function buildEQ() {
    const eq = $('hero-eq'); if (!eq) return;
    const heights = [25,50,75,95,65,100,70,55,80,60,40,75,90,50,30];
    eq.innerHTML = heights.map((h,i) =>
      `<div class="hero__bar" style="height:${h}%;--d:${0.4+i*0.06}s;"></div>`
    ).join('');
  }

  /* ══════════════════════════════════════════
     SONGS
  ══════════════════════════════════════════ */
  function renderSongs(songs) {
    songsPool = songs;
    const grid = $('songs-grid');
    if (!songs || songs.length === 0) {
      grid.innerHTML = `<div class="state-box"><p>Sin resultados. Probá otra búsqueda.</p></div>`;
      return;
    }
    grid.innerHTML = songs.map((s,i) => `
      <article class="song-card" role="listitem" tabindex="0"
               onclick="selectSong(${i})"
               onkeydown="if(event.key==='Enter') selectSong(${i})">
        <div class="song-card__thumb">
          <img src="${s.thumb}" alt="${escHtml(s.title)}" loading="lazy">
          <div class="song-card__overlay" aria-hidden="true">
            <button class="song-card__play" tabindex="-1">▶</button>
          </div>
          <span class="song-card__dur">${s.dur||''}</span>
        </div>
        <div class="song-card__info">
          <div class="song-card__title">${escHtml(s.title)}</div>
          <div class="song-card__artist">${escHtml(s.artist)}</div>
        </div>
      </article>
    `).join('');
    $$('.song-card').forEach((c,i) => {
      c.style.opacity='0'; c.style.transform='translateY(14px)';
      setTimeout(()=>{c.style.transition='opacity .35s ease,transform .35s ease';c.style.opacity='1';c.style.transform='translateY(0)';}, i*50);
    });
  }

  async function searchSongs(query) {
    const grid = $('songs-grid');
    // Si no hay API key real, busca en demo
    if (!query || CFG.YT_API_KEY === 'TU_API_KEY') {
      const q = (query||'').toLowerCase();
      const res = q ? DEMO_SONGS.filter(s=>s.title.toLowerCase().includes(q)||s.artist.toLowerCase().includes(q)) : DEMO_SONGS;
      renderSongs(res.length ? res : DEMO_SONGS);
      return;
    }
    grid.innerHTML = `<div class="state-box"><div class="spinner"></div><p>Buscando en YouTube...</p></div>`;
    try {
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query+' karaoke')}&type=video&maxResults=12&key=${CFG.YT_API_KEY}`;
      const res  = await fetch(url);
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const songs = data.items.map(item => ({
        id:     item.id.videoId,
        title:  item.snippet.title,
        artist: item.snippet.channelTitle,
        thumb:  item.snippet.thumbnails.medium.url,
        dur:    '',
      }));
      renderSongs(songs);
    } catch(err) {
      console.error('YouTube API:', err);
      toast('⚠️','Error al buscar. Revisá tu API Key.');
      renderSongs(DEMO_SONGS);
    }
  }

  function initSearch() {
    renderSongs(DEMO_SONGS);
    const input = $('song-search');
    const btn   = $('search-btn');
    btn.addEventListener('click', () => { const q=input.value.trim(); if(q) searchSongs(q); });
    input.addEventListener('keydown', e => { if(e.key==='Enter'){const q=input.value.trim();if(q) searchSongs(q);} });
  }

  /* ══════════════════════════════════════════
     PLAYER BAR
     FIX: ahora registra la canción actual y
     la barra progresa correctamente
  ══════════════════════════════════════════ */
  function selectSong(index) {
    const song = songsPool[index];
    if (!song) return;
    currentSong = song;

    $('pl-thumb').src    = song.thumb;
    $('pl-thumb').alt    = song.title;
    $('pl-title').textContent  = song.title;
    $('pl-artist').textContent = song.artist;
    $('pl-dur').textContent    = song.dur || '—';
    $('player').classList.add('on');

    // Si ya hay un ytPlayer cargado (modal abierto antes), detenerlo
    if (ytPlayer && ytPlayer.stopVideo) ytPlayer.stopVideo();

    clearInterval(playerTimer);
    let elapsed = 0;
    const total = parseDur(song.dur);
    $('pl-fill').style.width = '0%';
    $('pl-elapsed').textContent = '0:00';

    playerTimer = setInterval(() => {
      elapsed++;
      if (elapsed >= total) { clearInterval(playerTimer); return; }
      $('pl-fill').style.width = (elapsed / total * 100) + '%';
      $('pl-elapsed').textContent = fmtTime(elapsed);
    }, 1000);

    toast('🎵', `Seleccionado: ${song.title}`);
  }

  function initPlayer() {
    $('pl-close').addEventListener('click', () => {
      $('player').classList.remove('on');
      clearInterval(playerTimer);
      currentSong = null;
      if (ytPlayer && ytPlayer.stopVideo) ytPlayer.stopVideo();
    });
    $('sing-btn').addEventListener('click', () => {
      if (!currentSong) { toast('⚠️','Primero elegí una canción'); return; }
      openKaraoke(currentSong);
    });
  }

  /* ══════════════════════════════════════════
     YOUTUBE SDK — cargado en el <head>
     FIX: el SDK se carga en el HTML directamente,
     onYouTubeIframeAPIReady se llama solo
  ══════════════════════════════════════════ */
  window.onYouTubeIframeAPIReady = function () {
    ytReady = true;
  };

  /* ══════════════════════════════════════════
     KARAOKE MODAL
     FIX 1: el player de YT se crea correctamente
     FIX 2: la letra usa getCurrentTime() del player
             en vez de un timer independiente
  ══════════════════════════════════════════ */
  function openKaraoke(song) {
    const modal = $('k-modal');
    modal.classList.add('on');
    document.body.style.overflow = 'hidden';

    // Destruye player anterior si existe
    if (ytPlayer && ytPlayer.destroy) {
      try { ytPlayer.destroy(); } catch(e) {}
      ytPlayer = null;
    }

    const container = $('yt-player');
    container.innerHTML = ''; // limpia el contenedor

    if (ytReady && window.YT && window.YT.Player) {
      // Crea el player correctamente
      ytPlayer = new YT.Player('yt-player', {
        videoId:    song.id,
        playerVars: { autoplay:1, controls:1, rel:0, modestbranding:1 },
        events: {
          onReady: () => {
            $('k-status').textContent = '▶ Reproduciendo — letra sincronizada con el video';
            startLyricsSync();  // arranca la sincronización real
          },
          onStateChange: (e) => {
            // 1 = playing, 2 = paused, 0 = ended
            if (e.data === YT.PlayerState.PLAYING) {
              startLyricsSync();
            } else if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) {
              clearInterval(lyricTimer);
            }
          },
          onError: () => {
            container.innerHTML = ytIframe(song.id);
            $('k-status').textContent = '⚠️ Modo iframe — sincronización aproximada';
            startLyricsFallback(); // fallback si hay error de YT API
          }
        }
      });
    } else {
      // Fallback: iframe directo (sin API)
      container.innerHTML = ytIframe(song.id);
      $('k-status').textContent = '⚠️ API no disponible — sincronización aproximada';
      startLyricsFallback();
    }

    renderLyrics();
  }

  function ytIframe(videoId) {
    return `<iframe width="100%" height="100%"
      src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1"
      frameborder="0"
      allow="autoplay; encrypted-media; fullscreen"
      allowfullscreen></iframe>`;
  }

  function closeKaraoke() {
    $('k-modal').classList.remove('on');
    document.body.style.overflow = '';
    clearInterval(lyricTimer);
    if (ytPlayer && ytPlayer.pauseVideo) {
      try { ytPlayer.pauseVideo(); } catch(e) {}
    }
  }

  /* Dibuja las líneas de letra (sin marcar activa aún) */
  function renderLyrics() {
    const box = $('k-lyrics');
    box.innerHTML = DEMO_LYRICS.map((l,i) =>
      `<div class="lyric-line" id="ly-${i}">${l.txt}</div>`
    ).join('');
  }

  /*
    FIX CLAVE: usa ytPlayer.getCurrentTime() para sincronizar
    en vez de un timer local — así la letra sigue al video real
  */
  function startLyricsSync() {
    clearInterval(lyricTimer);
    lyricTimer = setInterval(() => {
      if (!ytPlayer || !ytPlayer.getCurrentTime) return;
      let elapsed;
      try { elapsed = ytPlayer.getCurrentTime(); } catch(e) { return; }
      syncLyrics(elapsed);
    }, 200);
  }

  /* Fallback cuando no hay API: usa Date.now() */
  function startLyricsFallback() {
    clearInterval(lyricTimer);
    const start = Date.now();
    lyricTimer = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      syncLyrics(elapsed);
      if (elapsed > DEMO_LYRICS[DEMO_LYRICS.length-1].t + 8) {
        clearInterval(lyricTimer);
        startLyricsFallback(); // reinicia
      }
    }, 200);
  }

  function syncLyrics(elapsed) {
    DEMO_LYRICS.forEach((l,i) => {
      const el = $(`ly-${i}`); if (!el) return;
      const isActive = elapsed >= l.t && (i === DEMO_LYRICS.length-1 || elapsed < DEMO_LYRICS[i+1].t);
      if (isActive) {
        el.classList.add('active'); el.classList.remove('past');
        el.scrollIntoView({ behavior:'smooth', block:'center' });
      } else if (elapsed >= l.t) {
        el.classList.remove('active'); el.classList.add('past');
      } else {
        el.classList.remove('active','past');
      }
    });
  }

  function initKaraoke() {
    $('k-modal-close').addEventListener('click', closeKaraoke);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && $('k-modal').classList.contains('on')) closeKaraoke();
    });
  }

  /* ══════════════════════════════════════════
     SALAS
     FIX: joinRoom() ahora muestra la sala activa
     con miembros, código, y botón para salir
  ══════════════════════════════════════════ */
  function renderRooms() {
    const grid = $('rooms-grid');
    grid.innerHTML = rooms.map(r => `
      <article class="room-card" role="listitem" tabindex="0"
               onclick="joinRoom('${escHtml(r.id)}')"
               onkeydown="if(event.key==='Enter') joinRoom('${escHtml(r.id)}')">
        <div class="room-card__top">
          <div class="room-card__name">${escHtml(r.name)}</div>
          <div class="room-card__live">
            <div class="room-card__dot"></div>
            ${r.total}/${r.max}
          </div>
        </div>
        <div class="room-card__song">${escHtml(r.song)}</div>
        <div class="room-card__foot">
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="room-card__avatars">
              ${r.avs.slice(0,4).map(a=>`<div class="room-card__av">${a}</div>`).join('')}
            </div>
            <span class="room-card__members">${r.total} cantando</span>
          </div>
          <button class="btn btn--outline btn--sm" tabindex="-1">Entrar</button>
        </div>
      </article>
    `).join('');

    $$('.room-card').forEach((c,i) => {
      c.style.opacity='0'; c.style.transform='translateY(12px)';
      setTimeout(()=>{c.style.transition='opacity .3s ease,transform .3s ease';c.style.opacity='1';c.style.transform='translateY(0)';}, i*80);
    });
  }

  /* FIX: entrar a una sala actualiza el estado y muestra el panel de sala activa */
  function joinRoom(id) {
    const room = rooms.find(r => r.id === id);
    if (!room) { toast('❌','Sala no encontrada'); return; }

    // Si ya está en esa sala, no hace nada
    if (activeRoom && activeRoom.id === id) {
      toast('ℹ️', `Ya estás en "${room.name}"`);
      return;
    }

    // Salir de la sala anterior si había una
    if (activeRoom) leaveRoom(true);

    activeRoom  = room;
    currentUser = currentUser || 'Vos';

    // Agrega al usuario a los miembros de la sala
    if (!room.members.includes(currentUser)) {
      room.members.push(currentUser);
      room.total = Math.min(room.total + 1, room.max);
      room.avs.push('😊');
      saveRooms();
      renderRooms();
    }

    // Muestra el panel de sala activa
    $('active-room-name').textContent = room.name;
    $('active-room-song').textContent = '♪ ' + room.song;
    $('active-room-code').textContent = room.id;
    $('active-room-members').innerHTML = room.members.map(m =>
      `<span class="room-member-chip">${m === currentUser ? '😊 '+m+' (vos)' : m}</span>`
    ).join('');
    $('active-room-bar').classList.add('on');

    // Scroll suave al panel
    setTimeout(() => $('active-room-bar').scrollIntoView({ behavior:'smooth', block:'center' }), 200);

    toast('🚪', `Entraste a "${room.name}"`);
    setTimeout(() => toast('🔑', `Código: ${room.id} — Compartíselo con tus amigos`), 700);
  }

  function leaveRoom(silent = false) {
    if (!activeRoom) return;
    const room = rooms.find(r => r.id === activeRoom.id);
    if (room && currentUser && room.members.includes(currentUser)) {
      room.members = room.members.filter(m => m !== currentUser);
      room.total   = Math.max(0, room.total - 1);
      room.avs     = room.avs.slice(0, -1);
      saveRooms();
      renderRooms();
    }
    activeRoom = null;
    $('active-room-bar').classList.remove('on');
    if (!silent) toast('👋', 'Saliste de la sala');
  }

  function initRoomModal() {
    const modal = $('room-modal');
    $('create-room-btn').addEventListener('click', () => { modal.classList.add('on'); $('room-name').focus(); });
    $('room-cancel-btn').addEventListener('click', () => modal.classList.remove('on'));
    modal.addEventListener('click', e => { if(e.target===modal) modal.classList.remove('on'); });
    $('leave-room-btn').addEventListener('click', () => leaveRoom());
    document.addEventListener('keydown', e => {
      if (e.key==='Escape' && modal.classList.contains('on')) modal.classList.remove('on');
    });

    $$('.modal__tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.modal__tab').forEach(t=>t.classList.remove('active'));
        $$('.tab-panel').forEach(p=>p.classList.remove('on'));
        tab.classList.add('active');
        $('tab-'+tab.dataset.tab).classList.add('on');
      });
    });

    $('room-confirm-btn').addEventListener('click', () => {
      const activeTab = document.querySelector('.modal__tab.active').dataset.tab;

      if (activeTab === 'crear') {
        const name = $('room-name').value.trim();
        const host = $('room-host').value.trim();
        if (!name) { shakeInput($('room-name')); toast('⚠️','Poné un nombre para la sala'); return; }
        if (!host) { shakeInput($('room-host')); toast('⚠️','Poné tu apodo'); return; }

        const code    = genCode();
        const newRoom = {
          id:      code,
          name:    name,
          song:    currentSong ? `${currentSong.title} — ${currentSong.artist}` : 'Sin canción elegida',
          avs:     ['😊'],
          members: [host],
          total:   1,
          max:     8,
        };
        rooms.unshift(newRoom);
        saveRooms();
        renderRooms();
        modal.classList.remove('on');
        $('room-name').value = $('room-host').value = '';

        // Entrar automáticamente a la sala recién creada
        currentUser = host;
        activeRoom  = newRoom;
        $('active-room-name').textContent = newRoom.name;
        $('active-room-song').textContent = '♪ ' + newRoom.song;
        $('active-room-code').textContent = newRoom.id;
        $('active-room-members').innerHTML = `<span class="room-member-chip">😊 ${host} (vos)</span>`;
        $('active-room-bar').classList.add('on');
        setTimeout(() => $('active-room-bar').scrollIntoView({ behavior:'smooth', block:'center' }), 200);
        toast('✅', `Sala "${name}" creada`);
        setTimeout(() => toast('🔑', `Código: ${code} — Compartíselo`), 700);

      } else {
        const code = $('room-code').value.trim().toUpperCase();
        const user = $('room-user').value.trim();
        if (!code) { shakeInput($('room-code')); toast('⚠️','Ingresá un código de sala'); return; }
        if (!user) { shakeInput($('room-user')); toast('⚠️','Poné tu apodo'); return; }

        const found = rooms.find(r => r.id === code);
        if (found) {
          currentUser = user;
          modal.classList.remove('on');
          $('room-code').value = $('room-user').value = '';
          joinRoom(code);
        } else {
          shakeInput($('room-code'));
          toast('❌', `No se encontró la sala "${code}"`);
        }
      }
    });
  }

  function genCode() { return Math.random().toString(36).substring(2,8).toUpperCase(); }
  function shakeInput(el) {
    el.style.borderColor = 'var(--accent-red)';
    el.style.animation   = 'none'; el.offsetHeight;
    el.style.animation   = 'shake .4s ease both';
    setTimeout(() => el.style.borderColor='', 1500);
  }

  /* ══════════════════════════════════════════
     PRODUCTOS
  ══════════════════════════════════════════ */
  function renderProducts(cat='todos') {
    const grid = $('products-grid');
    const list = cat==='todos' ? PRODUCTS : PRODUCTS.filter(p=>p.cat===cat);
    if (!list.length) {
      grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--text-muted);">Sin productos en esta categoría.</div>`;
      return;
    }
    grid.innerHTML = list.map(p=>`
      <article class="prod-card" role="listitem" data-id="${p.id}">
        <div class="prod-card__img" style="background:radial-gradient(circle at 50% 60%,${p.grad});">
          ${p.badge?`<div class="prod-card__badge"><span class="badge badge--${p.bt||'gold'}">${p.badge}</span></div>`:''}
          <span style="filter:drop-shadow(0 6px 18px rgba(0,0,0,.55));">${p.emoji}</span>
        </div>
        <div class="prod-card__body">
          <div class="prod-card__cat">${p.cat}</div>
          <div class="prod-card__name">${escHtml(p.name)}</div>
          <div class="prod-card__desc">${escHtml(p.desc)}</div>
          <div class="prod-card__foot">
            <div>
              ${p.old?`<span class="prod-card__old">${fmtPrice(p.old)}</span>`:''}
              <div class="prod-card__price">${fmtPrice(p.price)}</div>
            </div>
            <button class="cart-add-btn" onclick="addToCart(${p.id},this)" aria-label="Agregar ${escHtml(p.name)} al carrito">+</button>
          </div>
        </div>
      </article>
    `).join('');
    $$('.prod-card').forEach((c,i)=>{
      c.style.opacity='0';c.style.transform='translateY(16px)';
      setTimeout(()=>{c.style.transition='opacity .4s ease,transform .4s ease';c.style.opacity='1';c.style.transform='translateY(0)';},i*60);
    });
  }

  function initFilters() {
    $$('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.filter-btn').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.cat);
      });
    });
  }

  /* ══════════════════════════════════════════
     CARRITO
  ══════════════════════════════════════════ */
  function addToCart(id, btn) {
    const prod = PRODUCTS.find(p=>p.id===id); if(!prod) return;
    const ex = cart.find(i=>i.id===id);
    if (ex) ex.qty++;
    else cart.push({id:prod.id,name:prod.name,price:prod.price,emoji:prod.emoji,qty:1});
    saveCart(); refreshCartUI();
    btn.classList.add('ok'); btn.textContent='✓';
    setTimeout(()=>{btn.classList.remove('ok');btn.textContent='+';},1100);
    flyToCart(btn, prod.emoji);
    toast('🎸',`${prod.name} agregado`);
  }

  function flyToCart(btn, emoji) {
    const br = btn.getBoundingClientRect();
    const cr = $('cart-btn').getBoundingClientRect();
    const fly = document.createElement('span');
    fly.textContent = emoji;
    fly.style.cssText=`position:fixed;left:${br.left+br.width/2}px;top:${br.top+br.height/2}px;font-size:28px;pointer-events:none;z-index:9999;transition:left .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1),opacity .55s ease,transform .55s ease;transform:translate(-50%,-50%);`;
    document.body.appendChild(fly);
    requestAnimationFrame(()=>setTimeout(()=>{fly.style.left=`${cr.left+cr.width/2}px`;fly.style.top=`${cr.top+cr.height/2}px`;fly.style.opacity='0';fly.style.transform='translate(-50%,-50%) scale(0.3)';},20));
    setTimeout(()=>fly.remove(),650);
  }

  function changeQty(id,delta){const i=cart.find(i=>i.id===id);if(!i)return;i.qty=Math.max(1,i.qty+delta);saveCart();refreshCartUI();}
  function removeFromCart(id){cart=cart.filter(i=>i.id!==id);saveCart();refreshCartUI();toast('🗑️','Producto eliminado');}

  function renderCart() {
    const list  = $('cart-items');
    const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
    if (!cart.length) {
      list.innerHTML=`<div class="cart-empty"><div class="cart-empty__ico">🛒</div><p>Tu carrito está vacío</p><p style="font-size:.82rem;">Agregá instrumentos desde la tienda</p></div>`;
    } else {
      list.innerHTML=cart.map(item=>`
        <div class="cart-item">
          <div class="cart-item__ico">${item.emoji}</div>
          <div class="cart-item__info">
            <div class="cart-item__name">${escHtml(item.name)}</div>
            <div class="cart-item__price">${fmtPrice(item.price*item.qty)}</div>
          </div>
          <div class="cart-item__qty">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-n">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          </div>
          <button class="cart-rm" onclick="removeFromCart(${item.id})">✕</button>
        </div>
      `).join('');
    }
    $('cart-total').textContent = fmtPrice(total);
    $('wsp-btn').disabled = !cart.length;
  }

  function refreshCartUI() {
    const qty = cart.reduce((s,i)=>s+i.qty,0);
    $('cart-count').textContent = qty;
    $('cart-count').classList.toggle('visible', qty>0);
    renderCart();
  }

  function initCart() {
    const sidebar = $('cart-sidebar');
    const bg      = $('cart-bg');
    const openCart  = () => { sidebar.classList.add('on'); bg.classList.add('on'); document.body.style.overflow='hidden'; renderCart(); };
    const closeCart = () => { sidebar.classList.remove('on'); bg.classList.remove('on'); document.body.style.overflow=''; };
    $('cart-btn').addEventListener('click', openCart);
    $('cart-close-btn').addEventListener('click', closeCart);
    bg.addEventListener('click', closeCart);
    document.addEventListener('keydown', e => { if(e.key==='Escape'&&sidebar.classList.contains('on')) closeCart(); });
    $('wsp-btn').addEventListener('click', () => {
      if (!cart.length) return;
      const lines = cart.map(i=>`• ${i.name} (x${i.qty}) — ${fmtPrice(i.price*i.qty)}`).join('%0A');
      const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
      const msg   = [`🎸 *Pedido ${CFG.WA_NAME}*`,'',lines,'',`*Total: ${fmtPrice(total)}*`,'','Por favor confirmame disponibilidad y envío. ¡Gracias! 🙌'].join('%0A');
      window.open(`https://wa.me/${CFG.WA_NUMBER}?text=${msg}`,'_blank');
      toast('💬','Abriendo WhatsApp con tu pedido...');
    });
    refreshCartUI();
  }

  /* ══════════════════════════════════════════
     SCROLL REVEAL
  ══════════════════════════════════════════ */
  function initReveal() {
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';obs.unobserve(e.target);}});
    },{threshold:.1});
    document.querySelectorAll('.section-title,.section-sub,.eyebrow,.search-wrap,.filters').forEach(el=>{
      el.style.opacity='0';el.style.transform='translateY(18px)';el.style.transition='opacity .5s ease,transform .5s ease';
      obs.observe(el);
    });
  }

  /* ══════════════════════════════════════════
     INIT
  ══════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    buildEQ();
    initNav();
    initSearch();
    initPlayer();
    initKaraoke();
    renderRooms();
    initRoomModal();
    renderProducts();
    initFilters();
    initCart();
    initReveal();
  });