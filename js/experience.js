import {City} from './city.js';
import {clearRoom, nodes, renderRoom} from './rooms.js';

const find = (selector) => document.querySelector(selector);
const welcome = find('#welcome');
const farewell = find('#farewell');
const start = find('#startExperience');
const replay = find('#replay');
const header = find('header');
const main = find('main');
const stage = find('#stage');
const dialog = find('#modal');
const finish = find('#finish');
const loading = find('#city-loading');
const buttons = [...document.querySelectorAll('[data-zone]')];
const presentationButtons = [find('#welcome-presentation'), find('#presentation')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const visited = new Set();
const city = new City(find('#c'), openRoom);

let screen = 'welcome';
let presentation = false;
let returnFocus = null;
let roomIndex = -1;
let transition = null;
let stageAnimation = null;

function setContentActive(active) {
  header.inert = !active;
  main.inert = !active;
}

function syncPresentation() {
  document.documentElement.classList.toggle('presentation', presentation);
  for (const button of presentationButtons) {
    button.setAttribute('aria-pressed', presentation);
  }
}

function togglePresentation() {
  presentation = !presentation;
  syncPresentation();
  if (presentation) {
    document.documentElement.requestFullscreen?.().catch(() => {
      // The presentation layout also works inside the browser window.
    });
  } else if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
}

for (const button of presentationButtons) button.addEventListener('click', togglePresentation);
let wasFullscreen = false;
document.addEventListener('fullscreenchange', () => {
  if (wasFullscreen && !document.fullscreenElement) {
    presentation = false;
    syncPresentation();
  }
  wasFullscreen = Boolean(document.fullscreenElement);
});

function prepareCity() {
  loading.hidden = false;
  loading.textContent = 'Preparando la ciudad…';
  city.load().then(() => {
    loading.hidden = true;
  }).catch(() => {
    loading.textContent = 'La ciudad no se pudo cargar. ';
    const retry = document.createElement('button');
    retry.textContent = 'Reintentar';
    retry.addEventListener('click', prepareCity, {once:true});
    loading.append(retry);
  });
}

start.addEventListener('click', () => {
  screen = 'city';
  welcome.classList.add('leaving');
  welcome.inert = true;
  setContentActive(true);
  city.canvas.focus({preventScroll:true});
  city.resume();
  if (!city.ready) prepareCity();
});

function syncProgress() {
  find('#progress').textContent = `${visited.size} / 4 conexiones`;
  finish.hidden = visited.size !== 4;
  for (const button of buttons) {
    const seen = visited.has(Number(button.dataset.zone)) || city.visits.has(Number(button.dataset.zone));
    button.classList.toggle('visited', seen);
    const label = button.textContent.trim().replace(/^\d\s+/, '');
    button.setAttribute('aria-label', seen ? `${label}, visitado` : label);
  }
}

function animate(element, frames, duration) {
  if (reducedMotion.matches) return null;
  return element.animate(frames, {duration, easing:'cubic-bezier(.21,.75,.27,1)', fill:'both'});
}

function openRoom(index, trigger = buttons[index]) {
  if (screen !== 'city' || dialog.open) return;
  screen = 'room';
  stageAnimation?.cancel();
  city.setVisible(false);
  roomIndex = index;
  returnFocus = trigger;
  city.visit(index);
  if (index < 4) visited.add(index);
  syncProgress();

  dialog.dataset.zone = index;
  const background = new URL(`../room${index}.jpg`, import.meta.url);
  dialog.style.setProperty('--room-image', `url("${background.href}")`);
  find('.roomhead small').textContent = index === 4 ? 'CONTENIDO ESPECIAL' : 'UN MUNDO DE CONVERGENCIA';
  find('#mt').textContent = nodes[index].t;
  find('#md').textContent = nodes[index].d;
  renderRoom(index);
  dialog.showModal();
  find('#mt').focus({preventScroll:true});

  const point = nodes[index];
  const origin = `${point.x / 16.72}% ${point.y / 9.41}%`;
  transition = animate(dialog, [
    {opacity:0, transform:'scale(.975)', transformOrigin:origin},
    {opacity:1, transform:'scale(1)', transformOrigin:origin}
  ], 250);
}

function closeRoom() {
  if (!dialog.open) return;
  transition?.cancel();
  const point = nodes[roomIndex];
  const origin = `${point.x / 16.72}% ${point.y / 9.41}%`;
  stageAnimation = animate(stage, [
    {opacity:.8, transform:'scale(1.012)', transformOrigin:origin},
    {opacity:1, transform:'scale(1)', transformOrigin:origin}
  ], 220);
  clearRoom();
  dialog.close();
  screen = 'city';
  city.resume();
  returnFocus?.focus({preventScroll:true});
}

find('#close').addEventListener('click', closeRoom);
dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeRoom();
});
for (const button of buttons) {
  button.addEventListener('click', () => openRoom(Number(button.dataset.zone), button));
}

function reset() {
  visited.clear();
  city.reset();
  syncProgress();
}
find('#reset').addEventListener('click', reset);

let outro = null;
function showFarewell() {
  if (screen !== 'outro') return;
  screen = 'farewell';
  outro?.cancel();
  stage.classList.remove('converge');
  city.setVisible(false);
  setContentActive(false);
  farewell.hidden = false;
  replay.focus({preventScroll:true});
}

finish.addEventListener('click', () => {
  if (visited.size !== 4) return;
  if (screen === 'outro') {
    showFarewell();
    return;
  }
  if (screen !== 'city') return;
  screen = 'outro';
  city.stop();
  city.closePulse();
  stage.classList.add('converge');
  outro = animate(stage, [
    {transform:'scale(1)', filter:'brightness(1)'},
    {opacity:1, transform:'scale(1.046)', filter:'brightness(1.09)', offset:.66},
    {opacity:0, transform:'scale(1.07)', filter:'brightness(.66)'}
  ], 750);
  if (outro) outro.finished.then(showFarewell, () => {});
  else showFarewell();
});

replay.addEventListener('click', () => {
  reset();
  screen = 'welcome';
  farewell.hidden = true;
  welcome.inert = false;
  welcome.classList.remove('leaving');
  requestAnimationFrame(() => start.focus({preventScroll:true}));
});

const arrows = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'];
document.addEventListener('keydown', (event) => {
  if (screen === 'outro' && event.key === 'Escape') {
    screen = 'city';
    outro?.cancel();
    stage.classList.remove('converge');
    city.cancelPulse();
    finish.focus();
    return;
  }
  if (screen !== 'city' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (presentation && /^[1-5]$/.test(event.key) && !event.repeat) {
    event.preventDefault();
    openRoom(Number(event.key) - 1);
  } else if (arrows.includes(event.key)) {
    event.preventDefault();
    city.setKey(event.key, true);
  }
});
document.addEventListener('keyup', (event) => city.setKey(event.key, false));
window.addEventListener('blur', () => city.stop());
for (const button of document.querySelectorAll('[data-key]')) {
  button.addEventListener('pointerdown', (event) => {
    button.setPointerCapture(event.pointerId);
    city.setKey(button.dataset.key, true);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    button.addEventListener(type, () => city.setKey(button.dataset.key, false));
  }
}

syncProgress();
