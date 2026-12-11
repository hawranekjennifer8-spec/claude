#!/bin/sh
# Likos Metallbau – Konzeptseite. Echte Fotos und Logo von likos-metallbau.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e8256e3d-7ba9-4c23-9872-c1367d7ca349.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
