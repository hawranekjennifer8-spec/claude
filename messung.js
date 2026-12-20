/* Messung: Google Analytics 4 + Meta-Pixel, beides nur nach Einwilligung (§ 25 TDDDG, Art. 6 Abs. 1 lit. a DSGVO).
   Solange keine ID eingetragen ist, erscheint kein Banner, es wird nichts geladen und nichts gespeichert.
   Beim Eintragen einer ID IMMER zugleich datenschutz.html anpassen (Vorlage: MESSUNG-AKTIVIEREN.md). */
(() => {
  const GA4 = 'G-NJY5CKFTFP', META = '';
  if (!GA4 && !META) return;
  const KEY = 'jh-einwilligung', MAX = 180 * 864e5;
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && Date.now() - v.t < MAX ? v : null; } catch (_) { return null; } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify({ ...v, t: Date.now() })); } catch (_) {} };
  const load = src => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); };
  let ga = false, fb = false;
  function start(c) {
    if (c.statistik && GA4 && !ga) {
      ga = true; window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
      gtag('js', new Date()); gtag('config', GA4, { allow_google_signals: false, cookie_expires: 15552000, allow_ad_personalization_signals: false });
      load('https://www.googletagmanager.com/gtag/js?id=' + GA4);
    }
    if (c.marketing && META && !fb) {
      fb = true;
      const n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      load('https://connect.facebook.net/en_US/fbevents.js'); fbq('init', META); fbq('track', 'PageView');
    }
  }
  const track = (name, meta) => { if (ga) gtag('event', name); if (fb && meta) fbq('track', meta); };
  addEventListener('jh:anfrage', () => track('generate_lead', 'Lead'));
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a'); if (!a) return;
    if (a.href.startsWith('mailto:')) track('klick_email', 'Contact');
    else if (a.href.startsWith('tel:')) track('klick_anruf', 'Contact');
    else if (a.href.includes('instagram.com')) track('klick_instagram');
    else if (a.getAttribute('href').endsWith('#kontakt')) track('klick_anfrage'); });
  const wipe = () => document.cookie.split(';').forEach(c => { const k = c.split('=')[0].trim(); if (/^(_ga|_fbp|_fbc)/.test(k)) ['', location.hostname, '.' + location.hostname].forEach(d => document.cookie = k + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + (d ? ';domain=' + d : '')); });
  function banner() {
    if (document.getElementById('jhc')) return;
    const old = read() || {}, d = document.createElement('section'); d.id = 'jhc'; d.setAttribute('aria-label', 'Einwilligung');
    const row = (id, t, x, on) => on ? `<label><input type="checkbox" id="${id}"${old[id] ? ' checked' : ''}><span><b>${t}</b> ${x}</span></label>` : '';
    d.innerHTML = `<style>#jhc{position:fixed;z-index:180;left:16px;right:16px;bottom:16px;max-width:560px;margin:auto;background:#FBF7F0;color:#2B1A14;border:1px solid rgba(43,26,20,.2);border-radius:16px;padding:22px;box-shadow:0 18px 60px rgba(43,26,20,.22);font-size:16px;line-height:1.5;max-height:80vh;overflow:auto}#jhc h2{font:400 24px var(--serif);margin-bottom:8px}#jhc label{display:flex;gap:10px;margin-top:12px}#jhc input{width:20px;height:20px;flex:none;margin-top:2px}#jhc .r{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}#jhc button{min-height:48px;border-radius:99px;border:1px solid #2B1A14;background:#2B1A14;color:#F4EEE3;font:500 15px var(--sans);cursor:pointer}#jhc .s{grid-column:1/-1;background:none;color:#2B1A14}#jhc a{text-decoration:underline}@media(min-width:900px){#jhc{left:auto;right:28px;bottom:28px;margin:0;width:440px}}@media(min-width:1900px){#jhc{width:560px;font-size:19px}}</style><h2>Darf ich mitzählen?</h2><p>Mit deiner Einwilligung messe ich${META ? '' : ' mit Google Analytics'}, wie diese Website genutzt wird. Dabei werden Cookies gesetzt und Daten können in die USA übertragen werden. Du kannst das jederzeit im Footer ändern. Mehr in der <a href="/datenschutz">Datenschutzerklärung</a>.</p>${GA4 && META ? row('statistik', 'Statistik', '(Google Analytics)', GA4) + row('marketing', 'Marketing', '(Meta-Pixel)', META) : ''}<div class="r"><button data-a="0">${GA4 && META ? 'Alle ablehnen' : 'Ablehnen'}</button><button data-a="1">${GA4 && META ? 'Alle akzeptieren' : 'Akzeptieren'}</button>${GA4 && META ? '<button class="s" data-a="2">Auswahl speichern</button>' : ''}</div>`;
    document.body.append(d);
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const q = i => { const x = d.querySelector('#' + i); return !!(x && x.checked); };
      const c = b.dataset.a === '2' ? { statistik: q('statistik'), marketing: q('marketing') } : { statistik: b.dataset.a === '1' && !!GA4, marketing: b.dataset.a === '1' && !!META };
      const revoked = (ga && !c.statistik) || (fb && !c.marketing); save(c); d.remove(); if (!c.statistik || !c.marketing) wipe(); if (revoked) location.reload(); else start(c); });
  }
  const f = document.querySelector('.ft-links');
  if (f) { const b = document.createElement('a'); b.href = '#'; b.textContent = 'Cookie-Einstellungen'; b.onclick = e => { e.preventDefault(); e.stopPropagation(); banner(); }; f.append(b); }
  const c = read(); if (c) start(c); else if (!/datenschutz|impressum/.test(location.pathname)) {
    // Startseite: Hinweis erst beim Weiterscrollen, damit er den Live-Entwurf nicht verdeckt. Bis dahin wird nichts geladen.
    if (document.getElementById('arbeiten') && scrollY < innerHeight*1.6) { const s = () => { if (scrollY > innerHeight*1.6) { removeEventListener('scroll', s); banner(); } }; addEventListener('scroll', s, { passive: true }); }
    else banner();
  }
})();
