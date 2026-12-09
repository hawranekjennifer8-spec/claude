#!/bin/sh
# Das-Badezimmer – Konzeptseite (J.H. Digital Atelier). Kompletter Seitenstand inkl. echter Fotos/Logo der Originalseite liegt als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/a122d535-d4ea-426e-91e0-cac8f6b5a5e0.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
