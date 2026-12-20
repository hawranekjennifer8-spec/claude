# Messung einschalten (GA4 + Meta-Pixel)
1. In `messung.js` die Konstanten `GA4` (G-…) und/oder `META` (Pixel-ID) eintragen.
2. Im SELBEN Upload `datenschutz.html` ändern: Abschnitt 2 („setzt keine Cookies …“) ersetzen und die genutzten Dienste ergänzen.
   - Google Analytics 4: Google Ireland Ltd.; Zweck Reichweitenmessung; Cookies _ga, _ga_* ; Rechtsgrundlage Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG; USA-Übermittlung (DPF); Speicherdauer wie in GA4 eingestellt (2 Monate empfohlen); Widerruf über „Cookie-Einstellungen“.
   - Meta-Pixel: Meta Platforms Ireland Ltd.; Zweck Messung von Anzeigen; Cookie _fbp; gleiche Rechtsgrundlagen; gemeinsame Verantwortlichkeit Art. 26 DSGVO; USA-Übermittlung (DPF).
   - localStorage „jh-einwilligung“: speichert die Auswahl 180 Tage, § 25 Abs. 2 Nr. 2 TDDDG.
3. Auftragsverarbeitung mit Google im Konto annehmen, GA4-Ereignis `generate_lead` als Schlüsselereignis markieren.
4. Testen: vor Zustimmung und nach „Alle ablehnen“ darf keine Anfrage an Google/Meta gehen.
Ereignisse: generate_lead (Anfrage gesendet), klick_anfrage, klick_email, klick_instagram.
