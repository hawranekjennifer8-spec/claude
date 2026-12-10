#!/bin/sh
# Raab-Walz Malermeister & Stukkateurmeister – Konzeptseite. Echte Fotos und Logo von raab-walz.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/a45e29b7-e25f-4d7b-9a85-1ea3e0f19ef1.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
