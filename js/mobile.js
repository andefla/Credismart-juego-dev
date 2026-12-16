import {soleRows, groundOffset} from './avatar-ground.js';

export async function mountMobile() {
  const template = document.querySelector('#mobile-interface');
  document.body.replaceChildren(template.content.cloneNode(true));
  const {clearRoom, nodes, renderRoom} = await import('./rooms.js');

  const get = (id) => document.getElementById(id);
  const map = get('map');
  const world = get('world');
  const avatar = get('avatar');
  avatar.style.setProperty('--ground-offset', `${groundOffset}px`);
  avatar.style.setProperty('--sole-row', `${soleRows[0]}px`);
  const mapArt = get('map-art');
  const mapStatus = get('map-status');
  const paths = get('connections');
  const context = paths.getContext('2d');
  const visited = new Set();
  const pointers = new Map();
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const navNames = ['Centro de convergencia','Universo de marcas','Arena de experiencias','El espacio de tu marca','La convergencia en acción'];
  const markers = [];
  const destinations = [];
  let scale, offsetX, offsetY, gesture, dragged;
  let activeRoom = null;
  let view = 'map';
  let mapLoaded = false;
  let mapLoading = false;
  let effect;
  let walking = false;
  let position = {x:830,y:820};
  let lastTrigger;
  let lastScroll;
  let walkingAnimation;
  let stride;

  for (const [index,name] of navNames.entries()) {
    const mark = index === 4 ? '★' : index + 1;
    const pin = document.createElement('button');
    pin.textContent = mark;
    pin.setAttribute('aria-label',name);
    get('pins').append(pin);
    markers.push(pin);
    const button = document.createElement('button');
    button.className = 'destination';
    button.innerHTML = `<b aria-hidden="true">${mark}</b><span>${name}</span><i aria-hidden="true">→</i>`;
    get('destinations').append(button);
    destinations.push(button);
    button.addEventListener('click', () => openRoom(index, button));
    pin.addEventListener('click', () => {
      if (!dragged) openRoom(index, pin);
    });
  }

  function refreshProgress() {
    const count = visited.size - Number(visited.has(4));
    get('progress').textContent = `${count} de 4 visitados`;
    get('room-progress').textContent = get('progress').textContent;
    get('finish').hidden = count !== 4;
    for (const [index,name] of navNames.entries()) {
      for (const button of [markers[index],destinations[index]]) {
        button.classList.toggle('visited',visited.has(index));
        button.setAttribute('aria-label', visited.has(index) ? `${name}, visitado` : name);
      }
      const symbol = visited.has(index) ? '✓' : index === 4 ? '★' : index + 1;
      markers[index].textContent = symbol;
      destinations[index].firstElementChild.textContent = symbol;
    }
  }

  const clamp = (value,min,max) => Math.min(max,Math.max(min,value));
  function draw() {
    if (!map.clientWidth) return;
    const width = 1672 * scale;
    const height = 941 * scale;
    offsetX = width < map.clientWidth ? (map.clientWidth-width)/2 : clamp(offsetX,map.clientWidth-width,0);
    offsetY = height < map.clientHeight ? (map.clientHeight-height)/2 : clamp(offsetY,map.clientHeight-height,0);
    world.style.transform = `translate(${offsetX}px,${offsetY}px) scale(${scale})`;
    drawConnections();
    for (const [index,node] of nodes.entries()) {
      const x = offsetX + node.x*scale, y = offsetY + node.y*scale;
      const pin = markers[index];
      pin.style.left = `${x}px`;
      pin.style.top = `${y}px`;
      pin.hidden = x < 24 || x > map.clientWidth-24 || y < 24 || y > map.clientHeight-24;
    }
  }

  function drawConnections() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(map.clientWidth * ratio);
    const height = Math.round(map.clientHeight * ratio);
    if (paths.width !== width || paths.height !== height) {
      paths.width = width;
      paths.height = height;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, map.clientWidth, map.clientHeight);
    context.strokeStyle = '#ffe0c9';
    context.lineWidth = 2;
    for (const index of visited) {
      if (index === 4) continue;
      const {x,y} = nodes[index];
      context.beginPath();
      context.moveTo(offsetX + 830 * scale, offsetY + 550 * scale);
      context.quadraticCurveTo(offsetX + (x + 780) / 2 * scale,
        offsetY + (y + 575) / 2 * scale, offsetX + x * scale, offsetY + y * scale);
      context.stroke();
    }
  }

  async function loadMap() {
    if (mapLoaded || mapLoading) return;
    mapLoading = true;
    mapStatus.hidden = false;
    mapStatus.textContent = 'Cargando la ciudad…';
    try {
      mapArt.src = new URL('../assets/city/map.webp', import.meta.url);
      await mapArt.decode();
      mapLoaded = true;
      mapStatus.hidden = true;
    } catch {
      mapStatus.textContent = 'La ciudad no se pudo cargar. ';
      const retry = document.createElement('button');
      retry.textContent = 'Reintentar';
      retry.addEventListener('click', loadMap, {once:true});
      mapStatus.append(retry);
    } finally {
      mapLoading = false;
    }
  }

  function minScale() {
    return Math.min(map.clientWidth/1672,map.clientHeight/941);
  }
  function fit() {
    const target = Math.min((map.clientWidth-60)/690,(map.clientHeight-60)/345);
    scale = Math.max(minScale(),target);
    offsetX = map.clientWidth/2 - 785*scale;
    offsetY = map.clientHeight/2 - 557.5*scale;
    draw();
  }
  function zoom(newScale,x,y) {
    const next = clamp(newScale,minScale(),Math.max(1.7,minScale()*2));
    offsetX = x-(x-offsetX)*next/scale;
    offsetY = y-(y-offsetY)*next/scale;
    scale = next;
    draw();
  }

  const zoomActions = {
    fit,
    minus: () => zoom(scale/1.32,map.clientWidth/2,map.clientHeight/2),
    plus: () => zoom(scale*1.32,map.clientWidth/2,map.clientHeight/2)
  };
  for (const [id,action] of Object.entries(zoomActions)) {
    let lastTouch = -Infinity;
    get(id).addEventListener('pointerup',(event) => {
      if (event.pointerType !== 'touch') return;
      lastTouch = performance.now();
      action();
    });
    get(id).addEventListener('click',(event) => {
      if (event.detail === 0 || (event.pointerType !== 'touch' && performance.now() - lastTouch > 400)) action();
    });
  }
  let mapSize;
  new ResizeObserver(() => {
    if (!map.clientWidth) return;
    const current = [map.clientWidth,map.clientHeight].join();
    if (current !== mapSize) {
      mapSize = current;
      fit();
    }
  }).observe(map);

  function localPoint(e) {
    const rect = map.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  }
  function measure() {
    const [a,b] = pointers.values();
    if (!b) return {...a,distance:0};
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.hypot(a.x-b.x,a.y-b.y)};
  }

  map.addEventListener('pointerdown',(e) => {
    if (e.target.closest('.zoom')) return;
    if (!pointers.size) dragged = false;
    pointers.set(e.pointerId,localPoint(e));
    if (!e.target.closest('button')) map.setPointerCapture(e.pointerId);
    if (pointers.size > 1) dragged = true;
    gesture = measure();
  });
  map.addEventListener('pointermove',(e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId,localPoint(e));
    const next = measure();
    if (!dragged && Math.hypot(next.x-gesture.x,next.y-gesture.y)<8) return;
    dragged = true;
    if (!map.hasPointerCapture(e.pointerId)) map.setPointerCapture(e.pointerId);
    offsetX += next.x-gesture.x;
    offsetY += next.y-gesture.y;
    if (next.distance && gesture.distance) zoom(scale*next.distance/gesture.distance,next.x,next.y);
    else draw();
    gesture = next;
  });
  function release(e) {
    if (!pointers.delete(e.pointerId)) return;
    if (pointers.size) {
      gesture = measure();
      return;
    }
    if (e.type==='pointerup' && !dragged && walking && !e.target.closest('button')) {
      const {x,y} = localPoint(e);
      moveAvatar(clamp((x-offsetX)/scale,400,1250),clamp((y-offsetY)/scale,360,850));
    }
  }
  map.addEventListener('pointerup',release);
  map.addEventListener('pointercancel',release);

  function placeAvatar(x,y) {
    avatar.style.left = `${x}px`;
    avatar.style.top = `${y}px`;
  }
  function moveAvatar(x,y) {
    walkingAnimation?.cancel();
    stride?.cancel();
    const dx = x-position.x,dy = y-position.y;
    const row = Math.abs(dx)>Math.abs(dy) ? dx>0 ? 1 : 3 : dy>0 ? 2 : 0;
    avatar.style.backgroundPosition = `0 -${row*240}px`;
    avatar.style.setProperty('--sole-row', `${soleRows[row]}px`);
    placeAvatar(x,y);
    if (!motion.matches) {
      const duration = clamp(Math.hypot(dx,dy)*3,140,1550);
      walkingAnimation = avatar.animate([
        {left:`${position.x}px`,top:`${position.y}px`},
        {left:`${x}px`,top:`${y}px`}
      ],{duration});
      stride = avatar.animate(
        [0,1,2,3,0].map((frame) => ({backgroundPosition: `${-frame*120}px ${-row*240}px`,easing:'steps(1, end)'})),
        {duration:360,iterations:duration/360}
      );
    }
    position = {x,y};
  }
  get('walk').addEventListener('click',() => {
    walking = !walking;
    avatar.hidden = !walking;
    get('walk').setAttribute('aria-pressed',walking);
    get('walk').textContent = walking ? 'Dejar de caminar' : 'Caminar';
    document.querySelector('.map-actions p').textContent = walking ? 'Toca el suelo para caminar. Arrastra para mover el mapa.' : 'Arrastra, pellizca o toca un edificio.';
    placeAvatar(position.x,position.y);
  });

  function pauseWalking() {
    walkingAnimation?.cancel();
    stride?.cancel();
  }

  function showView(next) {
    view = next;
    const showMap = view === 'map';
    get('mobile-view-title').textContent = showMap ? 'Ciudad' : 'Espacios';
    get('map-area').hidden = !showMap;
    get('directory').hidden = showMap;
    get('view-map').setAttribute('aria-pressed', showMap);
    get('view-spaces').setAttribute('aria-pressed', !showMap);
    if (showMap) {
      if (scale === undefined) fit();
      else draw();
      loadMap();
    } else {
      pauseWalking();
    }
  }

  function start(next) {
    get('welcome').hidden = true;
    get('city').hidden = false;
    showView(next);
    window.scrollTo(0,0);
    (next === 'map' ? map : get('directory')).focus({preventScroll:true});
  }
  get('explore').addEventListener('click', () => start('map'));
  get('browse').addEventListener('click', () => start('spaces'));
  get('view-map').addEventListener('click', () => showView('map'));
  get('view-spaces').addEventListener('click', () => showView('spaces'));

  function openRoom(index,trigger,fromHistory = false) {
    if (get('city').hidden) return;
    if (!fromHistory) history.pushState({mobileRoom:index}, '');
    activeRoom = index;
    pauseWalking();
    effect?.cancel();
    lastTrigger = trigger;
    lastScroll = window.scrollY;
    get('city').hidden = true;
    const room = get('room');
    room.dataset.zone = index;
    const background = index === 3 || index === 4
      ? new URL(`../room${index}.jpg`, import.meta.url)
      : `room${index}.jpg`;
    room.style.setProperty('--image', `url("${background}")`);
    get('back').textContent = view === 'map' ? '← Volver al mapa' : '← Volver a espacios';
    get('room-label').textContent = index === 4 ? 'ESPACIO ESPECIAL' : 'UN MUNDO DE CONVERGENCIA';
    get('room-title').textContent = nodes[index].t;
    get('room-description').textContent = nodes[index].d;
    renderRoom(index);
    room.hidden = false;
    visited.add(index);
    refreshProgress();
    window.scrollTo(0,0);
    get('room-title').focus({preventScroll:true});
    if (!motion.matches) effect = room.animate([{opacity:.45},{opacity:1}],{duration:220});
  }
  function backToCity() {
    if (activeRoom === null) return;
    activeRoom = null;
    effect?.cancel();
    clearRoom();
    get('room').hidden = true;
    get('city').hidden = false;
    draw();
    window.scrollTo(0,lastScroll);
    lastTrigger?.focus({preventScroll:true});
  }
  get('back').addEventListener('click', () => history.back());
  window.addEventListener('popstate', (event) => {
    const next = event.state?.mobileRoom;
    if (activeRoom !== null) backToCity();
    if (Number.isInteger(next) && nodes[next]) openRoom(next,view === 'map' ? markers[next] : destinations[next],true);
  });
  history.replaceState(null, '');

  get('finish').addEventListener('click',() => {
    pauseWalking();
    get('city').hidden = true;
    get('farewell').hidden = false;
    window.scrollTo(0,0);
    get('replay').focus({preventScroll:true});
    if (!motion.matches) get('farewell').animate([{opacity:.3},{opacity:1}],{duration:320});
  });
  get('replay').addEventListener('click',() => {
    visited.clear();
    refreshProgress();
    if (walking) get('walk').click();
    position = {x:830,y:820};
    scale = undefined;
    placeAvatar(position.x,position.y);
    window.scrollTo(0,0);
    get('farewell').hidden = true;
    get('welcome').hidden = false;
    get('explore').focus();
  });
}
