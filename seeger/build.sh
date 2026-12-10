#!/bin/sh
# Autolackiererei Seeger & Seeger – Konzeptseite. Echte Fotos und Logo von seegerundseeger.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/9c013ea4-5956-4ef4-9a04-265bb6faf28b.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
