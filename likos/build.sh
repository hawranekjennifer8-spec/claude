#!/bin/sh
# Likos Metallbau – Konzeptseite. Echte Fotos und Logo von likos-metallbau.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/98b4223e-ba2e-46c1-b2e8-46a213dc8be2.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
