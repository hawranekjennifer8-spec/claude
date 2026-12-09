#!/bin/sh
# Schreinerei-Maus – Konzeptseite (J.H. Digital Atelier). Kompletter Seitenstand inkl. echter Fotos/Logo der Originalseite liegt als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/8e102f8a-40e3-44ef-be25-4e33155bd3a8.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
