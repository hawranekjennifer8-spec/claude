#!/bin/sh
# B-und-B-Haustechnik – Konzeptseite (J.H. Digital Atelier). Kompletter Seitenstand inkl. echter Fotos/Logo der Originalseite liegt als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/21246045-d826-4e14-885a-0a4373620ca9.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
