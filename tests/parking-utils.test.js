// Glass Parking Finder — pure-logic tests (node --test).
// Run from the app dir: node --test tests/parking-utils.test.js
const assert = require('assert');
const test = require('node:test');
const PU = require('../parking-utils.js');

test('module exports expected surface', () => {
  assert.ok(PU);
  ['formatDistance', 'haversine', 'bearing', 'parkingTypeFromTags',
   'feeClass', 'isPaidParking', 'compassDir'].forEach(function (k) {
    assert.strictEqual(typeof PU[k], 'function', 'missing ' + k);
  });
  assert.strictEqual(PU.EARTH_R, 6371000);
});

test('formatDistance switches m/km at 1000', () => {
  assert.strictEqual(PU.formatDistance(800, 'm', 'km'), '800 m');
  assert.strictEqual(PU.formatDistance(1000, 'm', 'km'), '1.0 km');
  assert.strictEqual(PU.formatDistance(1500, 'm', 'km'), '1.5 km');
  assert.strictEqual(PU.formatDistance(0, 'm', 'km'), '0 m');
  assert.strictEqual(PU.formatDistance(-5, 'm', 'km'), '0 m');
  // defaults (no units)
  assert.strictEqual(PU.formatDistance(800), '800 m');
  assert.strictEqual(PU.formatDistance(2500), '2.5 km');
});

test('haversine matches V3 inline (R=6371e3)', () => {
  var a = { lat: 51.5074, lon: -0.1278 };
  var b = { lat: 48.8566, lon: 2.3522 };
  var d = PU.haversine(a, b);
  assert.ok(d > 340000 && d < 347000, 'London->Paris ~' + Math.round(d / 1000) + 'km');
  assert.strictEqual(PU.haversine({ lat: 0, lon: 0 }, { lat: 0, lon: 0 }), 0);
  // ~90 deg at equator ~ quarter circumference (~10007km)
  var q = PU.haversine({ lat: 0, lon: 0 }, { lat: 0, lon: 90 });
  assert.ok(q > 10006000 && q < 10010000, 'quarter-circ ~' + Math.round(q / 1000) + 'km');
});

test('bearing returns 0..360', () => {
  // north: tiny east step from origin
  assert.ok(PU.bearing({ lat: 0, lon: 0 }, { lat: 0.001, lon: 0 }) < 1); // ~0 (north)
  // east step
  assert.ok(PU.bearing({ lat: 0, lon: 0 }, { lat: 0, lon: 0.001 }) > 89 &&
    PU.bearing({ lat: 0, lon: 0 }, { lat: 0, lon: 0.001 }) < 91); // ~90 (east)
  var s = PU.bearing({ lat: 51.5, lon: -0.1 }, { lat: 48.85, lon: 2.35 });
  assert.ok(s >= 0 && s < 360);
});

test('parkingTypeFromTags classifies OSM tags', () => {
  assert.strictEqual(PU.parkingTypeFromTags({ parking: 'paid' }), 'paid');
  assert.strictEqual(PU.parkingTypeFromTags({ fee: 'yes' }), 'paid');
  assert.strictEqual(PU.parkingTypeFromTags({ 'parking:condition': 'paid' }), 'paid');
  assert.strictEqual(PU.parkingTypeFromTags({ 'parking:paid': 'yes' }), 'paid');
  assert.strictEqual(PU.parkingTypeFromTags({ parking: 'meter' }), 'paid');   // metered => paid
  assert.strictEqual(PU.parkingTypeFromTags({ parking: 'free' }), 'free');
  assert.strictEqual(PU.parkingTypeFromTags({ fee: 'no' }), 'free');
  assert.strictEqual(PU.parkingTypeFromTags({ parking: 'garage' }), 'garage');
  assert.strictEqual(PU.parkingTypeFromTags({ building: 'yes' }), 'garage');
  assert.strictEqual(PU.parkingTypeFromTags({ parking: 'street' }), 'street');
  assert.strictEqual(PU.parkingTypeFromTags({ parking: 'surface' }), 'surface');
  assert.strictEqual(PU.parkingTypeFromTags({}), 'unknown');
  assert.strictEqual(PU.parkingTypeFromTags(null), 'unknown');
  assert.strictEqual(PU.parkingTypeFromTags({ foo: 'bar' }), 'unknown');
});

test('feeClass + isPaidParking', () => {
  assert.strictEqual(PU.feeClass({ parking: 'paid' }), 'paid');
  assert.strictEqual(PU.feeClass({ parking: 'free' }), 'free');
  assert.strictEqual(PU.feeClass({ parking: 'garage' }), 'unknown');
  assert.strictEqual(PU.feeClass({}), 'unknown');
  assert.strictEqual(PU.isPaidParking({ parking: 'paid' }), true);
  assert.strictEqual(PU.isPaidParking({ parking: 'free' }), false);
  assert.strictEqual(PU.isPaidParking({ parking: 'garage' }), false);
  assert.strictEqual(PU.isPaidParking({ fee: 'yes' }), true);
  assert.strictEqual(PU.isPaidParking({}), false);
  assert.strictEqual(PU.isPaidParking(null), false);
});

test('compassDir 8-point', () => {
  assert.strictEqual(PU.compassDir(0), 'N');
  assert.strictEqual(PU.compassDir(90), 'E');
  assert.strictEqual(PU.compassDir(45), 'NE');
  assert.strictEqual(PU.compassDir(180), 'S');
  assert.strictEqual(PU.compassDir(270), 'W');
  assert.strictEqual(PU.compassDir(315), 'NW');
  assert.strictEqual(PU.compassDir(-90), 'W');      // normalized
  assert.strictEqual(PU.compassDir(450), 'E');      // wraps (450 = 360+90 = east)
});


test('OSM garage classification and HTML text escaping cover edge cases', () => {
  assert.strictEqual(PU.parkingTypeFromTags({parking:'multi-storey'}), 'garage');
  assert.strictEqual(PU.parkingTypeFromTags({building:'no',parking:'surface'}), 'surface');
  assert.strictEqual(PU.escapeHtml('<b title="x">&\'</b>'), '&lt;b title=&quot;x&quot;&gt;&amp;&#39;&lt;/b&gt;');
});
