export const nodes=[{x:820,y:385,t:'Centro de convergencia',d:'Una conversación nace en un estudio multimedia y se transforma en audio, video y contenidos digitales.'},{x:1100,y:470,t:'Un universo de marcas',d:'Diferentes voces. Una misma capacidad de conectar.'},{x:1130,y:720,t:'Arena de experiencias',d:'La comunicación trasciende las pantallas y se convierte en encuentros reales.'},{x:525,y:730,t:'El espacio de tu marca',d:'Todas nuestras capacidades convergen para crear oportunidades para tu marca.'},{x:440,y:475,t:'La convergencia en acción',d:'Un espacio especial para descubrir cómo una idea se transforma en resultados.'}];
export const content=[`<div data-convergence-player></div><p>Una conversación. Múltiples formatos. Un ecosistema conectado.</p>`,`<div id="brandGallery"></div>`,null];const brands=[['Caracol Radio',2],['Radioacktiva',6],['Bésame',5],['Tropicana',4],['LOS40',7]];export function showGallery(){const el=document.querySelector('#video');el.querySelectorAll('video').forEach(v=>v.pause());el.scrollTop=0;el.innerHTML='<div class="brandgrid">'+brands.map(([name,id],i)=>`<button class="brandcard" data-brand="${i}"><img src="p${id}.jpg" alt=""><span>▶ ${name}</span></button>`).join('')+'</div><button class="secondary" data-audience="0">▥ Nuestras audiencias</button>'}function showBrand(i){const [name,id]=brands[i];const el=document.querySelector('#video');el.querySelectorAll('video').forEach(v=>v.pause());el.scrollTop=0;el.innerHTML=`<div class="brandbar"><button data-gallery>← Todas las marcas</button><h3>${name}</h3></div><div data-player></div>`;
mountPlayer(el.querySelector('[data-player]'), { src: `media${id}.mp4`, poster: `p${id}.jpg`, name, autoplay: true });
el.querySelector('[data-gallery]').focus({preventScroll:true});
}
function showGeneral(){const el=document.querySelector('#video');el.querySelectorAll('video').forEach(v=>v.pause());el.scrollTop=0;el.innerHTML=`<div class="brandbar"><button data-gallery>← Todas las marcas</button><h3>Nuestras audiencias</h3></div><div class="stats"><div class="tile"><strong>+13,7 M</strong>Oyentes AM-FM</div><div class="tile"><strong>+37 M</strong>Usuarios digitales mensuales</div><div class="tile"><strong>700</strong>Ciudades y municipios</div><div class="tile"><strong>47 M</strong>Seguidores en redes</div><div class="tile"><strong>125</strong>Frecuencias de radio</div><div class="tile"><strong>26</strong>Departamentos / regiones</div><div class="tile"><strong>75%</strong>Cobertura territorial</div><div class="tile"><strong>820 M</strong>Reproducciones de video</div><div class="tile"><strong>8,5 M</strong>Oyentes streaming</div><div class="tile"><strong>18 M</strong>Visitantes web + app</div></div><p><small>Fuente: PPT comercial PRISA Media, TGI R2 2025, Social Media, Adobe Analytics y Triton Digital 2025–2026. Indicadores no acumulables.</small></p>`}const audienceData=[{"name": "Caracol Radio", "metrics": ["3,6 M", "4,6 M", "7 M", "22,4 M"], "gender": [["Mujeres", 47], ["Hombres", 53]], "age": [["12-17", 7.1], ["18-34", 31.9], ["35-54", 38.8], ["55-64", 19.2], ["65+", 3.0]], "nse": [["BAJO", 31.5], ["MEDIO", 42.6], ["ALTO", 26.0]], "interest": [["Finanzas", 191.0], ["Entrevistas", 184.0], ["Autos", 181.0], ["Noticias", 178.0], ["Salud", 173.0], ["Deportes", 173.0]], "dev": [["Smartphone", 40], ["Radio", 36], ["Computador / tablet", 18], ["Smart TV", 5]], "src": "6 y 8", "aff": true}, {"name": "Radioacktiva", "metrics": ["304 K", "453 K", "341 K", "3,4 M"], "gender": [["Mujeres", 47], ["Hombres", 53]], "age": [["12-17", 3.9], ["18-34", 34.7], ["35-44", 39.9], ["45-64", 18.4], ["65+", 3.2]], "nse": [["BAJO", 31.6], ["MEDIO", 40.1], ["ALTO", 28.3]], "interest": [["Noticias", 52.9], ["Humor", 49.1], ["Finanzas", 41.0], ["Deportes", 39.0], ["Entrevista", 36.8]], "dev": [["Smartphone", 94], ["Computador", 89], ["Smart TV", 71], ["Consolas", 47]], "src": "17 y 19", "aff": false}, {"name": "Bésame", "metrics": ["2 M", "1,8 M", "387 K", "2,9 M"], "gender": [["Mujeres", 63], ["Hombres", 37]], "age": [["12-17", 7.6], ["18-34", 27.9], ["35-54", 40.6], ["55-64", 22.0], ["65+", 2.0]], "nse": [["BAJO", 45.6], ["MEDIO", 31.4], ["ALTO", 23.0]], "interest": [["Noticias", 46.2], ["Salud/Belleza", 38.3], ["Humor", 35.7], ["Deportes", 32.2], ["Estética", 31.0]], "dev": [["Smartphone", 86], ["Computador", 77], ["Smart TV", 54], ["Tablet", 36]], "src": "14 y 16", "aff": false}, {"name": "Tropicana", "metrics": ["2,3 M", "1,8 M", "1,5 M", "9,1 M"], "gender": [["Mujeres", 62], ["Hombres", 38]], "age": [["12-17", 7.3], ["18-34", 27.0], ["35-54", 41.2], ["55-64", 21.4], ["65+", 3.1]], "nse": [["BAJO", 45.9], ["MEDIO", 33.4], ["ALTO", 20.7]], "interest": [["Noticias", 59.3], ["Humor", 47.1], ["Deportes", 42.1], ["Entrevista", 39.9], ["Salud", 39.3]], "dev": [["Smartphone", 87], ["Computador", 81], ["Smart TV", 60], ["Tablet", 34]], "src": "11 y 13", "aff": false}, {"name": "LOS40", "metrics": ["336 K", "286 K", "796 K", "7,6 M"], "gender": [["Mujeres", 56], ["Hombres", 44]], "age": [["12-17", 6.1], ["18-24", 15.8], ["25-34", 32.5], ["35-44", 21.3], ["45-54", 14.2], ["55+", 10.1]], "nse": [["BAJO", 37.9], ["MEDIO", 39.6], ["ALTO", 22.5]], "interest": [["Noticias", 54.0], ["Humor", 45.1], ["Deportes", 43.5], ["Finanzas", 41.1], ["Salud", 41.0]], "dev": [["Smartphone", 87], ["Computador", 80], ["Smart TV", 52], ["Tablet", 40]], "src": "20 y 22", "aff": false}];function audienceTabs(i){return '<div class="nav audience-tabs">'+['General',...audienceData.map(d=>d.name)].map((n,j)=>`<button class="${j===i?'selected':''}" data-audience="${j}" aria-pressed="${j===i}">${n}</button>`).join('')+'</div>'}function showAudiences(i=0){showGeneral();const el=document.querySelector('#video');el.querySelector('.brandbar').insertAdjacentHTML('afterend',audienceTabs(i));if(!i)return;const d=audienceData[i-1];const bars=(title,items,unit='%',max=100)=>`<section class="tile"><h3>${title}</h3>${items.map(([k,v])=>`<div class="barlabel"><span>${k}</span><b>${String(v).replace('.',',')}${unit}</b></div><div class="track"><div style="width:${Math.min(100,v/max*100)}%"></div></div>`).join('')}</section>`;el.querySelector('.stats').outerHTML=`<h2>${d.name}</h2><div class="stats">${d.metrics.map((v,j)=>`<div class="tile"><strong>${v}</strong>${['Oyentes radio nacional U30D','Oyentes streaming','Visitantes únicos','Seguidores'][j]}</div>`).join('')}</div><h2>¿Con quién conectamos?</h2><div class="profilegrid">${bars('Género',d.gender)}${bars('Edades',d.age)}${bars('Nivel socioeconómico',d.nse)}${bars(d.aff?'Temas de interés · índice de afinidad':'Temas de interés',d.interest,d.aff?'':'%',d.aff?220:100)}${bars('Dispositivos utilizados',d.dev)}</div>`;el.lastElementChild.innerHTML=`<small>Fuente: PPT DECATHLON, diapositivas ${d.src}. TGI Choices R2 2025; alcance digital y streaming 2026 según presentación. Caracol: marzo 2026; otras marcas: mes no especificado. Indicadores no acumulables.</small>`}

const pane = document.querySelector('#video');
let disposeSpecialRoom;
const roomStyles = new Map();
function loadRoomStyle(name) {
  if (!roomStyles.has(name)) {
    roomStyles.set(name, new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = new URL(`../css/${name}.css`, import.meta.url);
      link.addEventListener('load', resolve, {once: true});
      link.addEventListener('error', () => {
        roomStyles.delete(name);
        link.remove();
        reject(new Error(`No se pudo cargar la hoja ${name}.`));
      }, {once: true});
      document.head.append(link);
    }));
  }
  return roomStyles.get(name);
}

function releaseVideos() {
  for (const video of pane.querySelectorAll('video')) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
}

export function clearRoom() {
  disposeSpecialRoom?.();
  disposeSpecialRoom = undefined;
  releaseVideos();
  pane.replaceChildren();
}

export function renderRoom(index) {
  if (index === 4) {
    let open = true;
    let unmount;
    pane.innerHTML = '<p role="status">Cargando Fichaje Nacional…</p>';
    disposeSpecialRoom = () => {
      open = false;
      unmount?.();
    };
    Promise.all([loadRoomStyle('fichaje'), import('./fichaje.js')]).then(([, {mountFichaje}]) => {
      if (open) unmount = mountFichaje(pane);
    }).catch(() => {
      if (open) pane.textContent = 'No se pudo cargar Fichaje Nacional. Vuelve a abrir la sala para reintentar.';
    });
    return;
  }
  if (index === 2) {
    let open = true;
    pane.innerHTML = '<p role="status">Cargando Arena de experiencias…</p>';
    disposeSpecialRoom = () => { open = false; };
    Promise.all([loadRoomStyle('arena'), import('./arena.js')]).then(([, {mountArena}]) => {
      if (open) mountArena(pane, mountPlayer, releaseVideos);
    }).catch(() => {
      if (open) pane.textContent = 'No se pudo cargar la Arena. Vuelve a abrir la sala para reintentar.';
    });
    return;
  }
  if (index === 3) {
    let open = true;
    let unmount;
    pane.innerHTML = '<p role="status">Cargando la propuesta CrediSmart…</p>';
    disposeSpecialRoom = () => {
      open = false;
      unmount?.();
    };
    Promise.all([loadRoomStyle('brand-q1'), import('./brand-q1.js')]).then(([, {mountBrandQ1}]) => {
      if (open) unmount = mountBrandQ1(pane);
    }).catch(() => {
      if (open) pane.textContent = 'No se pudo cargar la propuesta. Vuelve a abrir la sala para reintentar.';
    });
    return;
  }
  pane.innerHTML = content[index];
  pane.scrollTop = 0;
  if (index === 1) showGallery();
  if (index === 0) {
    mountPlayer(pane.querySelector('[data-convergence-player]'), {
      src: 'convergencia.mp4',
      name: nodes[0].t
    });
  }
}

pane.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if ('brand' in button.dataset) {
    pane.dataset.previousBrand = button.dataset.brand;
    clearRoom();
    showBrand(Number(button.dataset.brand));
  }
  if ('gallery' in button.dataset) {
    clearRoom();
    showGallery();
    const previous = pane.dataset.previousBrand;
    (previous !== '' && pane.querySelector(`[data-brand="${previous}"]`) || pane.querySelector('[data-audience]')).focus();
    pane.dataset.previousBrand = '';
  }
  if ('audience' in button.dataset) {
    const index = Number(button.dataset.audience);
    showAudiences(index);
    pane.querySelector(`[data-audience="${index}"]`).focus({preventScroll:true});
  }
});

function mountPlayer(slot, {src, poster, name, autoplay = false}) {
  slot.className = 'player-frame';
  const player = document.createElement('div');
  player.className = 'player';
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'none';
  video.setAttribute('aria-label', name);
  if (poster) video.poster = poster;
  video.src = src;

  const overlay = document.createElement('div');
  overlay.className = 'player-overlay';
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  const action = document.createElement('button');
  action.type = 'button';
  overlay.append(status, action);
  player.append(video, overlay);
  slot.append(player);

  function show(message, label = '') {
    status.textContent = message;
    action.textContent = label;
    action.hidden = !label;
    overlay.hidden = !message && !label;
  }

  function play() {
    show('Cargando video…');
    video.play().catch((error) => {
      if (!video.isConnected || error.name === 'AbortError') return;
      if (video.error) show('El video no se pudo cargar.', 'Reintentar');
      else show('Selecciona Reproducir para iniciar el video.', 'Reproducir');
    });
  }

  action.addEventListener('click', () => {
    if (video.error) video.load();
    video.focus({preventScroll:true});
    play();
  });
  video.addEventListener('waiting', () => {
    if (!video.paused) show('Cargando video…');
  });
  video.addEventListener('playing', () => show(''));
  video.addEventListener('pause', () => {
    if (!video.error && video.currentTime > 0) show('');
  });
  video.addEventListener('error', () => {
    if (video.isConnected) show('El video no se pudo cargar.', 'Reintentar');
  });
  if (autoplay) play();
  else show('', 'Reproducir');
}
