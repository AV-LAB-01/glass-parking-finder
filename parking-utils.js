/**
 * Glass Parking Finder — pure helpers (V3+).
 *
 * Mirrors the V3 inline geo/distance math AND adds the MEDIUM feature
 * "parking fee estimation from OSM tags" (pure classification). Unit-testable
 * with `node --test`. No DOM, no geolocation, no network.
 * Browser exposes window.ParkingUtils (UMD); Node uses module.exports.
 * 600x600 HUD — not medical / not legal navigation advice.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ParkingUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var EARTH_R = 6371000; // meters (matches V3 inline R=6371e3)

  function norm(v) { return v == null ? '' : String(v).toLowerCase().trim(); }
  function toRad(n) { return Number(n) * Math.PI / 180; }
  function toDeg(n) { return Number(n) * 180 / Math.PI; }

  // Mirrors V3 inline formatDist(m) core math (units passed in for i18n-free purity).
  function formatDistance(m, mUnit, kmUnit) {
    var n = Number(m); m = n > 0 ? n : 0;
    if (m < 1000) return Math.round(m) + ' ' + (mUnit || 'm');
    return (m / 1000).toFixed(1) + ' ' + (kmUnit || 'km');
  }

  function haversine(a, b) {
    var dLat = toRad(b.lat - a.lat);
    var dLon = toRad(b.lon - a.lon);
    var x = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return EARTH_R * 2 * Math.atan2(Math.sqrt(Math.min(1, x)), Math.sqrt(Math.max(0, 1 - x)));
  }

  function bearing(a, b) {
    var dLon = toRad(b.lon - a.lon);
    var y = Math.sin(dLon) * Math.cos(toRad(b.lat));
    var x = Math.cos(toRad(a.lat)) * Math.sin(toRad(b.lat)) -
      Math.sin(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.cos(dLon);
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
  }

  // ---- OSM parking tag classification (MEDIUM feature) ----
  function parkingTypeFromTags(tags) {
    if (!tags || typeof tags !== 'object') return 'unknown';
    var p = norm(tags['parking']);
    var fee = norm(tags['fee']);
    var cond = norm(tags['parking:condition']);
    var pfee = norm(tags['parking:fee']);
    var ppaid = norm(tags['parking:paid']);
    var pboth = norm(tags['parking:both']);
    var pleft = norm(tags['parking:left']);
    var pright = norm(tags['parking:right']);
    var paid = fee === 'yes' || p === 'paid' || cond === 'paid' || pfee === 'yes' || ppaid === 'yes' ||
      pboth === 'paid' || pleft === 'paid' || pright === 'paid' ||
      ['meter', 'metered', 'pay'].indexOf(p) >= 0;
    if (paid) return 'paid';
    if (fee === 'no' || p === 'free' || cond === 'free') return 'free';
    if (['garage', 'carport', 'multi-storey', 'underground'].indexOf(p) >= 0 || (norm(tags['building']) && norm(tags['building']) !== 'no')) return 'garage';
    if (['street', 'lane', 'roadside', 'parallel', 'perpendicular'].indexOf(p) >= 0) return 'street';
    if (['surface', 'lot', 'bay'].indexOf(p) >= 0) return 'surface';
    return 'unknown';
  }

  function feeClass(tags) {
    var t = parkingTypeFromTags(tags);
    if (t === 'paid' || t === 'free') return t;
    return 'unknown';
  }
  function isPaidParking(tags) {
    var c = feeClass(tags);
    return c === 'paid';
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Compass direction (8-point) from a bearing in degrees.
  function compassDir(deg) {
    var dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    var d = (Number(deg) % 360 + 360) % 360;
    return dirs[Math.round(d / 45) % 8];
  }

  return {
    EARTH_R: EARTH_R,
    escapeHtml: escapeHtml,
    formatDistance: formatDistance,
    haversine: haversine,
    bearing: bearing,
    parkingTypeFromTags: parkingTypeFromTags,
    feeClass: feeClass,
    isPaidParking: isPaidParking,
    compassDir: compassDir
  };
});
