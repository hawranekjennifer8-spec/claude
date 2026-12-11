#!/bin/sh
# Autolackiererei Seeger & Seeger – Konzeptseite. Echte Fotos und Logo von seegerundseeger.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/c4178ff1-d1d9-45e5-8966-a89ae8c2d564.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
