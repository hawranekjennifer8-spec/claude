#!/bin/sh
# Schreinerei Antik & Design SAD – Konzeptseite. Echte Fotos von schreinerei-antik-design.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/416348c3-60f0-4a2d-880c-51130c7eba9b.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
