#!/bin/sh
# David-Stahl-Malerfachbetrieb – Konzeptseite (J.H. Digital Atelier). Kompletter Seitenstand inkl. echter Fotos/Logo der Originalseite liegt als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/103bb845-1efe-4798-b468-778e25d77935.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
