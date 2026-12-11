#!/bin/sh
# Raab-Walz Malermeister & Stukkateurmeister – Konzeptseite. Echte Fotos und Logo von raab-walz.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/99ae0421-dc0e-40ad-819d-b9502e103005.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
