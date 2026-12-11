#!/bin/sh
# Likos Metallbau – Konzeptseite. Echte Fotos und Logo von likos-metallbau.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/b691666e-fc38-4ca7-b396-fd41d71d3d20.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
