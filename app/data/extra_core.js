/* Per-section add-ons: everyday examples (ex), difficult words (w), teacher audio (AUDIO), and new sections */
window.EXTRA = window.EXTRA || {};
window.AUDIO = window.AUDIO || {};
// X(key, {ex:[[title, text],...], w:[[word, meaning],...], en:'...', hi:'...'})
window.X = function (key, o) {
  if (o.ex || o.w) window.EXTRA[key] = { ex: o.ex || [], w: o.w || [] };
  if (o.en || o.hi) window.AUDIO[key] = { en: o.en, hi: o.hi };
};
// NEW(unitId, {h, hy, html}, addons) appends a new section and registers its add-ons
window.NEW = function (uid, sec, o) {
  const u = window.UNITS.find(x => x.id === uid);
  if (!u) return;
  sec.isNew = 1;
  u.sections.push(sec);
  if (o) window.X(uid + ':' + (u.sections.length - 1), o);
};
// DEEPEN(unitId, index, html): replace a section's notes in place (same position → progress marks stay valid)
window.DEEPEN = function (uid, i, html) {
  const u = window.UNITS.find(x => x.id === uid);
  if (u && u.sections[i] && html) u.sections[i].html = html;
};
