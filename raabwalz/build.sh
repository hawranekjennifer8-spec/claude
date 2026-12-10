#!/bin/sh
# Raab-Walz Malermeister & Stukkateurmeister – Konzeptseite. Echte Fotos und Logo von raab-walz.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/fc0c9de8-9035-4929-bc4e-728d836572e3.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
