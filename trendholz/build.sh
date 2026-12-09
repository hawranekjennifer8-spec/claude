#!/bin/sh
# Schreinerei-Trendholz – Konzeptseite (J.H. Digital Atelier). Kompletter Seitenstand inkl. echter Fotos/Logo der Originalseite liegt als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/67feffe0-48a8-4380-97d4-ffef7326bd50.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
