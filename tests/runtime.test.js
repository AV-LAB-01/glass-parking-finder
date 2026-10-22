const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const PU = require('../parking-utils.js');
const root = path.join(__dirname, '..');
function load(page, extra = {}) {
  const source = fs.readFileSync(path.join(root, page), 'utf8');
  const elements = new Map();
  const timers = [];
  const element = id => {
    if (!elements.has(id)) elements.set(id, { style: {}, value: '0', textContent: '', innerHTML: '',
      classList: { add() {}, remove() {}, toggle() {} }, handlers: {},
      addEventListener(name, fn) { this.handlers[name] = fn; }, appendChild() {} });
    return elements.get(id);
  };
  const context = vm.createContext({ console, Date, Math, JSON, Number, String, Array, Object,
    document: { getElementById: element, querySelectorAll: () => [], createElement: () => element('created'), documentElement: {} },
    navigator: { language: 'en' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    innerWidth: 360, addEventListener() {}, ParkingUtils: PU,
    setInterval() {}, clearInterval() {}, setTimeout(fn) { timers.push(fn); }, alert() {}, ...extra });
  context.window = context;
  for (const match of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!/\bsrc=/.test(match[1])) vm.runInContext(match[2], context);
  }
  return { context, element, timers, run: code => vm.runInContext(code, context) };
}

test('demo loads and simulates search, next, previous, heading and unavailable camera', async () => {
  const d = load('demo.html');
  assert.ok(d.element('spot-name').textContent.length);
  assert.equal(d.element('hud').style.transform, 'scale(' + 340 / 600 + ')');
  const first = d.element('spot-name').textContent;
  d.element('sim-tap').handlers.click();
  assert.notEqual(d.element('spot-name').textContent, first);
  d.element('sim-gesture').handlers.click();
  assert.equal(d.element('spot-name').textContent, first);
  const before = d.element('ar-arrow').style.transform;
  d.element('sim-heading').value = '180';
  d.element('sim-heading').handlers.input();
  assert.notEqual(d.element('ar-arrow').style.transform, before);
  d.element('sim-voice').handlers.click();
  d.timers.shift()();
  assert.equal(d.element('spot-name').textContent, first);
  await d.element('sim-cam').handlers.click();
  assert.match(d.element('cam-status').textContent, /unavailable/);
});

test('live search keeps zero coordinates, uses shared classification and escapes OSM text', async () => {
  const d = load('index.html', { fetch: async () => ({ ok: true, json: async () => ({ elements: [
    { id: 1, lat: 0, lon: 0, tags: { parking: 'multi-storey', name: '<img src=x onerror=alert(1)>', capacity: '<b>4</b>' } },
    { id: 2, center: { lat: 0.002, lon: 0 }, tags: { 'parking:fee': 'yes' } },
    { id: 3, lat: 200, lon: 1 }
  ] }) }) });
  d.run('state.pos={lat:0,lon:0}');
  await d.run('searchNearby()');
  assert.equal(d.run('state.spots.length'), 2);
  assert.equal(d.run('state.spots[0].type'), 'garage');
  assert.equal(d.run('state.spots[1].type'), 'paid');
  assert.equal(d.run('state.searchCount'), 1);
  assert.doesNotMatch(d.element('list-container').innerHTML, /<img|<b>/);
  d.run('toggleFavoriteCurrent()');
  assert.doesNotMatch(d.element('favorites-container').innerHTML, /<img/);
  d.run('removeFav(1)');
  assert.equal(d.run('state.favorites.length'), 0);
});

test('failed and overlapping searches do not consume quota', async () => {
  let resolve;
  let calls = 0;
  const d = load('index.html', { fetch: () => { calls++; return new Promise(r => { resolve = r; }); } });
  d.run('state.pos={lat:1,lon:1}');
  const pending = d.run('searchNearby()');
  await d.run('searchNearby()');
  assert.equal(calls, 1);
  resolve({ ok: false });
  await pending;
  assert.equal(d.run('state.searchCount'), 0);
  assert.equal(d.run('state.searching'), false);
});

test('PWA URLs remain within an arbitrary sub-path and use only local precache assets', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  for (const url of [manifest.start_url, manifest.scope, ...manifest.icons.map(i => i.src)]) {
    assert.ok(new URL(url, 'https://example.invalid/nested/app/').pathname.startsWith('/nested/app/'));
  }
  const worker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.doesNotMatch(worker, /https:\/\/|['"]\/(?:index|manifest|icon)/);
});


test('malformed persisted JSON does not prevent app startup', () => {
  const d = load('index.html', { localStorage: { getItem: key => ['gpf_favs','gpf_user'].includes(key) ? '{' : null, setItem() {} } });
  assert.equal(d.run('state.favorites.length'), 0);
  assert.equal(d.run('state.authUser'), null);
});

test('timer uses elapsed time and validates inputs', () => {
  let tick;
  let now = 1000;
  class Clock extends Date { static now() { return now; } }
  const d = load('index.html', { Date: Clock, setInterval: fn => { tick = fn; return 1; } });
  d.element('timer-h').value = '0';
  d.element('timer-m').value = '1';
  d.run('startTimer()');
  now += 45000;
  tick();
  assert.equal(d.run('state.timerRemaining'), 15);
  now += 20000;
  tick();
  assert.equal(d.run('state.timerRemaining'), 0);
  d.element('timer-m').value = 'invalid';
  d.run('startTimer()');
  assert.equal(d.run('state.timerRemaining'), 0);
});
