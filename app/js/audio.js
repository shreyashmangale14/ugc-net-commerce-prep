/* Audio teacher: speaks the hand-written explanation for a section.
   window.AUDIO['p1u1:0'] = {en:'...', hi:'...'} (hi = Hindi with English keywords) */
(function () {
  window.AUDIO = window.AUDIO || {};
  const synth = window.speechSynthesis;
  let voices = [];
  let cur = null; // {key, lang, parts, i, btn}
  const RATES = [0.8, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2, 2.2, 2.5];
  let rate = 1;
  try { rate = parseFloat(localStorage.getItem('netc_rate')) || 1; } catch (e) {}

  function loadVoices() { if (synth) voices = synth.getVoices() || []; }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  function pickVoice(lang) {
    if (!voices.length) loadVoices();
    const by = (re) => voices.filter(v => re.test(v.lang.replace('_', '-')));
    const pref = (list) => list.find(v => /google|natural|neural|premium|enhanced/i.test(v.name)) || list[0];
    if (lang === 'hi') return pref(by(/^hi(-|$)/i)) || null;
    return pref(by(/^en-IN/i)) || pref(by(/^en-GB/i)) || pref(by(/^en(-|$)/i)) || null;
  }

  function split(text) {
    // speak sentence by sentence: avoids long-utterance cut-offs and lets us show captions
    return (String(text || '').replace(/\s+/g, ' ').match(/[^.!?।]+[.!?।]+["')]*|[^.!?।]+$/g) || []).map(s => s.trim()).filter(Boolean);
  }

  const bar = document.createElement('div');
  bar.className = 'aud-bar';
  bar.innerHTML = `<div class="aud-top"><span class="aud-dot"></span><b class="aud-title"></b><span class="spacer"></span>
    <button class="aud-c" data-a="prev" title="Previous line">⏮</button>
    <button class="aud-c" data-a="toggle" title="Pause / resume">⏸</button>
    <button class="aud-c" data-a="next" title="Next line">⏭</button>
    <select class="aud-c aud-rate" title="Speed" aria-label="Speed">${RATES.map(r => `<option value="${r}">${r}×</option>`).join('')}</select>
    <button class="aud-c" data-a="stop" title="Close">✕</button></div>
    <div class="aud-cap"></div><div class="aud-prog"><span></span></div>`;
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(bar));
  const $b = (s) => bar.querySelector(s);

  function setBtn(btn, on) {
    if (!btn) return;
    btn.classList.toggle('on', on);
    btn.querySelector('i').textContent = on ? '⏸' : '▶';
  }

  function stop() {
    if (synth) synth.cancel();
    if (cur) setBtn(cur.btn, false);
    cur = null;
    bar.classList.remove('show');
  }

  function speakPart() {
    if (!cur) return;
    if (cur.i >= cur.parts.length) { const b = cur.btn; stop(); if (b) toast2('Explanation finished ✓'); return; }
    const txt = cur.parts[cur.i];
    $b('.aud-cap').textContent = txt;
    $b('.aud-prog span').style.width = ((cur.i + 1) / cur.parts.length * 100) + '%';
    const u = new SpeechSynthesisUtterance(txt);
    const v = pickVoice(cur.lang);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = cur.lang === 'hi' ? 'hi-IN' : 'en-IN';
    u.rate = Math.min(10, rate * (cur.lang === 'hi' ? 0.95 : 1));
    const token = cur.token;
    u.onend = () => { if (cur && cur.token === token && !cur.paused) { cur.i++; speakPart(); } };
    u.onerror = (e) => { if (e.error === 'interrupted' || e.error === 'canceled') return; if (cur && cur.token === token) { cur.i++; speakPart(); } };
    synth.speak(u);
  }

  function restartAt(i) {
    if (!cur) return;
    cur.token++; cur.paused = false; synth.cancel();
    cur.i = Math.max(0, Math.min(i, cur.parts.length - 1));
    $b('[data-a="toggle"]').textContent = '⏸';
    setTimeout(speakPart, 60);
  }

  function toast2(m) { const t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); }

  function play(key, lang, btn, title) {
    if (!synth) { toast2('Audio is not supported in this browser. Try Chrome or Safari.'); return; }
    const item = window.AUDIO[key];
    if (!item || !item[lang]) { toast2('Audio explanation not available for this section'); return; }
    if (cur && cur.key === key && cur.lang === lang) { // same button = pause/resume
      togglePause(); return;
    }
    stop();
    if (lang === 'hi' && !pickVoice('hi')) toast2('No Hindi voice found on this device — install a Hindi (India) voice in system settings for best results.');
    cur = { key, lang, parts: split(item[lang]), i: 0, btn, token: 1, paused: false };
    setBtn(btn, true);
    $b('.aud-title').textContent = (lang === 'hi' ? 'हिंदी + English · ' : 'English · ') + title;
    $b('[data-a="toggle"]').textContent = '⏸';
    $b('.aud-rate').value = String(rate);
    bar.classList.add('show');
    speakPart();
  }

  function togglePause() {
    if (!cur) return;
    if (cur.paused) { cur.paused = false; setBtn(cur.btn, true); $b('[data-a="toggle"]').textContent = '⏸'; restartAt(cur.i); }
    else { cur.paused = true; cur.token++; synth.cancel(); setBtn(cur.btn, false); $b('[data-a="toggle"]').textContent = '▶'; }
  }

  bar.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]'); if (!a || !cur) return;
    const act = a.dataset.a;
    if (act === 'stop') stop();
    else if (act === 'toggle') togglePause();
    else if (act === 'prev') restartAt(cur.i - 1);
    else if (act === 'next') restartAt(cur.i + 1);
  });

  bar.addEventListener('change', (e) => {
    if (!e.target.classList.contains('aud-rate')) return;
    rate = parseFloat(e.target.value) || 1;
    try { localStorage.setItem('netc_rate', rate); } catch (err) {}
    if (cur && !cur.paused) restartAt(cur.i);
  });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-aud]'); if (!b) return;
    e.preventDefault();
    play(b.dataset.aud, b.dataset.lang, b, b.dataset.title || '');
  });
  window.addEventListener('hashchange', stop);
  // Chrome sometimes stalls long queues; nudge it
  setInterval(() => { if (cur && !cur.paused && synth && synth.paused) synth.resume(); }, 4000);

  window.audioSetRate = function (r) { rate = parseFloat(r) || 1; try { localStorage.setItem('netc_rate', rate); } catch (e) {} $b('.aud-rate').value = String(rate); if (cur && !cur.paused) restartAt(cur.i); };

  window.audioButtons = function (key, title) {
    if (!window.AUDIO[key]) return '';
    const t = String(title).replace(/"/g, '&quot;').replace(/<[^>]+>/g, '');
    return `<div class="aud-btns"><span class="aud-lbl">🎧 Listen to the teacher</span>
      <button class="aud-btn" data-aud="${key}" data-lang="en" data-title="${t}"><i>▶</i> English</button>
      <button class="aud-btn hi" data-aud="${key}" data-lang="hi" data-title="${t}"><i>▶</i> हिंदी + English</button></div>`;
  };
})();
