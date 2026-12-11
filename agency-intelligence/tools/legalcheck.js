// Rechts-Check einer Website (Stand der Rechtslage: Dezember 2026).
// Nutzung: node legalcheck.js <url> [out.json]
// Nur objektiv messbare Tatsachen – keine rechtliche Bewertung im Einzelfall.
const { chromium } = require('playwright') ;
const fs = require('fs');
const url = process.argv[2], out = process.argv[3];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';
const THIRD = [
  [/fonts\.(googleapis|gstatic)\.com/, 'gfonts', 'Lädt beim Aufruf Schriftarten von Google-Servern (fonts.googleapis.com) – ohne vorherige Einwilligung.'],
  [/(google-analytics\.com|googletagmanager\.com|analytics\.google)/, 'ga', 'Lädt beim Aufruf Google Analytics / Google Tag Manager – vor jeder Einwilligung.'],
  [/(maps\.googleapis\.com|maps\.google\.|google\.[a-z.]+\/maps)/, 'gmaps', 'Lädt beim Aufruf eine Google-Maps-Karte – ohne vorherige Einwilligung.'],
  [/(youtube\.com|youtube-nocookie\.com|ytimg\.com)/, 'yt', 'Lädt beim Aufruf YouTube-Inhalte – ohne vorherige Einwilligung.'],
  [/(facebook\.(net|com)|fbcdn\.net|instagram\.com)/, 'meta', 'Lädt beim Aufruf Inhalte von Facebook/Meta – ohne vorherige Einwilligung.'],
  [/(google\.com\/recaptcha|gstatic\.com\/recaptcha)/, 'recaptcha', 'Lädt beim Aufruf Google reCAPTCHA – ohne vorherige Einwilligung.'],
  [/(bootstrapcdn\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|code\.jquery\.com|ajax\.googleapis\.com)/, 'cdn', 'Lädt beim Aufruf Dateien von externen Servern (CDN), wodurch die IP-Adresse der Besucher übertragen wird.'],
];
const norm = s => s.replace(/\s+/g, ' ');
const ctxt = (s, re, n = 70) => { const m = s.match(re); if (!m) return null; const i = m.index; return norm(s.slice(Math.max(0, i - n), i + m[0].length + n)).trim(); };

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ userAgent: UA, viewport: { width: 1366, height: 900 }, ignoreHTTPSErrors: false });
  const p = await ctx.newPage();
  const reqs = new Set();
  p.on('request', r => { try { reqs.add(new URL(r.url()).host + new URL(r.url()).pathname); } catch (e) {} });
  const F = []; const add = (key, text, beleg) => F.push({ key, text, beleg });
  let res, finalUrl, certErr = null;
  try { res = await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); }
  catch (e) { certErr = e.message.split('\n')[0]; }
  if (certErr) {
    if (/ERR_CERT|SSL/i.test(certErr)) add('ssl', 'Das SSL-Zertifikat der Website ist ungültig – Browser zeigen eine Sicherheitswarnung.', certErr);
    else add('down', 'Die Website war beim Test nicht erreichbar.', certErr);
    fs.writeFileSync(out || '/dev/stdout', JSON.stringify({ url, findings: F }, null, 1)); await b.close(); return;
  }
  await p.waitForTimeout(2500);
  finalUrl = p.url();
  if (!finalUrl.startsWith('https://')) add('http', 'Die Website läuft ohne Verschlüsselung (http statt https) – Browser markieren sie als „Nicht sicher“.', finalUrl);
  const host = new URL(finalUrl).host.replace(/^www\./, '');
  const home = await p.evaluate(() => document.body ? document.body.innerText : '');
  // Cookie-Hinweis mit Zustimmung durch Weitersurfen
  const surf = ctxt(home, /(durch die (weitere )?nutzung|weiter(e)? ?surfen|mit der nutzung dieser (web)?seite|indem sie (die|diese) (web)?seite (weiter )?nutzen)[^.]{0,120}(einverstanden|zu|zustimm)/i, 40);
  if (surf) add('surf', 'Der Cookie-Hinweis geht von Zustimmung durch bloßes Weitersurfen aus. Eine Einwilligung muss aktiv erteilt werden (EuGH „Planet49“, § 25 TDDDG).', surf);
  // Dritte vor Einwilligung
  const hosts = [...reqs];
  for (const [re, key, text] of THIRD) { const hit = hosts.find(h => re.test(h) && !h.includes(host)); if (hit) add(key, text, hit); }
  const cookies = (await ctx.cookies()).filter(c => /^(_ga|_gid|_gat|_fbp|_gcl|NID|IDE|1P_JAR|VISITOR_INFO)/.test(c.name));
  if (cookies.length) add('cookies', 'Setzt beim ersten Aufruf Tracking-Cookies, bevor eine Einwilligung erteilt wurde.', cookies.map(c => c.name + '@' + c.domain).join(', '));
  // Links zu Impressum / Datenschutz
  const links = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => ({ h: a.href, t: (a.innerText || a.title || '').trim().toLowerCase() })));
  const find = re => { const l = links.find(x => re.test(x.t)) || links.find(x => re.test(x.h.toLowerCase())); return l && l.h; };
  const impUrl = find(/impressum|imprint/), dsUrl = find(/datenschutz|privacy|dsgvo/);
  const grab = async u => { try { const r = await p.goto(u, { waitUntil: 'networkidle', timeout: 30000 }); await p.waitForTimeout(800); return { status: r ? r.status() : 0, text: await p.evaluate(() => document.body ? document.body.innerText : ''), title: await p.title() }; } catch (e) { return { status: 0, text: '', err: e.message }; } };
  let imp = null, ds = null;
  if (!impUrl) { const inl = /impressum/i.test(home) ? home : ''; if (inl) imp = { status: 200, text: home, inline: true }; else add('noimp', 'Auf der Startseite ist kein Link zum Impressum zu finden.', finalUrl); }
  else imp = await grab(impUrl);
  if (imp && (imp.status >= 400 || /seite nicht gefunden|page not found|404/i.test(imp.title || '') || /^\s*404\b|seite (wurde )?nicht gefunden/i.test(imp.text.slice(0, 400))))
    add('imp404', `Der Impressum-Link führt auf eine Fehlerseite (${imp.status || 'Fehler'}).`, impUrl);
  if (!dsUrl) { if (!/datenschutzerkl/i.test(home)) add('nods', 'Auf der Startseite ist kein Link zur Datenschutzerklärung zu finden.', finalUrl); }
  else { ds = await grab(dsUrl); if (ds.status >= 400 || /^\s*404\b|seite (wurde )?nicht gefunden/i.test(ds.text.slice(0, 400))) add('ds404', `Der Datenschutz-Link führt auf eine Fehlerseite (${ds.status || 'Fehler'}).`, dsUrl); }
  const legal = ((imp && imp.text) || '') + '\n' + ((ds && ds.text) || '');
  const I = (imp && imp.text) || '';
  if (I) {
    let c;
    if ((c = ctxt(I, /§\s*\d+[a-z]?\s*(Abs\.?\s*\d+\s*)?(TMG|TDG|MDStV)\b|Telemediengesetz|Teledienstegesetz/i)))
      add('tmg', 'Das Impressum verweist noch auf das Telemediengesetz (TMG). Das TMG gilt seit dem 14.05.2024 nicht mehr – es wurde durch das Digitale-Dienste-Gesetz (DDG) ersetzt.', c);
    if ((c = ctxt(I, /§\s*55\s*(Abs\.?\s*\d\s*)?RStV|Rundfunkstaatsvertrag/i)))
      add('rstv', 'Das Impressum nennt noch § 55 Rundfunkstaatsvertrag (RStV). Der RStV wurde bereits 2020 durch den Medienstaatsvertrag (MStV, § 18) abgelöst.', c);
    if ((c = ctxt(I + '\n' + home, /ec\.europa\.eu\/consumers\/odr|Online-Streitbeilegung \(OS\)|Plattform zur Online-Streitbeilegung/i)))
      add('os', 'Das Impressum verweist noch auf die EU-Plattform zur Online-Streitbeilegung. Die Plattform wurde am 20.07.2025 abgeschaltet; der Hinweis ist nicht mehr zutreffend.', c);
    const rf = I.match(/\b(GmbH\s*&\s*Co\.?\s*KG|GmbH|UG \(haftungsbeschränkt\)|\bUG\b|\bAG\b|\bKG\b|\bOHG\b|e\.\s?K\.)/);
    if (rf && !/(HRB|HRA|Handelsregister|Registergericht|Registernummer)/i.test(I)) add('reg', `Das Impressum nennt die Rechtsform „${rf[1]}“, aber kein Handelsregister mit Registernummer (Pflichtangabe nach § 5 DDG).`, rf[1]);
    if (rf && /GmbH|UG|AG/.test(rf[1]) && !/(Geschäftsführ|vertreten durch|Vertretungsberechtigt|Vorstand)/i.test(I)) add('vert', 'Das Impressum nennt keine vertretungsberechtigte Person (z. B. Geschäftsführer), obwohl eine Kapitalgesellschaft betrieben wird.', rf[1]);
    if (!F.some(f=>f.key==='imp404') && !/@|\(at\)|\[at\]/i.test(I)) add('nomail', 'Im Impressum fehlt eine E-Mail-Adresse (Pflichtangabe nach § 5 DDG).', '');
    if ((c = ctxt(I, /bitte eintragen|lorem ipsum|platzhalter|musterstra(ß|ss)e|max mustermann|\[firma\]|xxx/i))) add('placeholder', 'Im Impressum stehen noch Platzhaltertexte.', c);
    if ((c = ctxt(I, /jimdo|wix\.com|mit [A-Z][\w ]{0,20} erstellt!|kostenlose (web)?seite anmelden/i))) add('ad', 'Im Impressum steht Werbung des Baukasten-Anbieters.', c);
  }
  const D = (ds && ds.text) || '';
  if (D) {
    let c;
    if ((c = ctxt(D, /\bTTDSG\b|Telekommunikation-Telemedien-Datenschutz-Gesetz/i))) add('ttdsg', 'Die Datenschutzerklärung nennt noch das TTDSG. Es heißt seit dem 14.05.2024 TDDDG.', c);
    if ((c = ctxt(D, /Privacy[ -]Shield/i))) add('shield', 'Die Datenschutzerklärung stützt sich noch auf das „EU-US Privacy Shield“. Dieses wurde vom EuGH bereits am 16.07.2020 für ungültig erklärt.', c);
    if ((c = ctxt(D, /§\s*\d+\s*(Abs\.?\s*\d+\s*)?TMG\b|Telemediengesetz/i))) add('dstmg', 'Die Datenschutzerklärung verweist noch auf das Telemediengesetz (TMG), das seit dem 14.05.2024 nicht mehr gilt.', c);
    if ((c = ctxt(D, /BDSG[- ]alt|Bundesdatenschutzgesetz \(BDSG\) in der Fassung|§\s*28\s*BDSG/i))) add('bdsg', 'Die Datenschutzerklärung stützt sich noch auf das alte BDSG (vor der DSGVO von 2018).', c);
    const yr = D.match(/(Stand|Gültig ab|zuletzt aktualisiert)[^0-9]{0,20}((19|20)\d\d)/i);
    if (yr && +yr[2] <= 2019) add('dsold', `Die Datenschutzerklärung trägt den Stand ${yr[2]}.`, yr[0]);
  }
  await b.close();
  const r = { url, finalUrl, impUrl, dsUrl, findings: F };
  if (out) fs.writeFileSync(out, JSON.stringify(r, null, 1)); else console.log(JSON.stringify(r, null, 1));
})();
