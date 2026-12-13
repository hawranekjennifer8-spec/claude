#!/bin/sh
# Galabau Baksi – Konzeptseite. Echte Fotos von galabau-baksi.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/d56dba04-c455-4309-ae34-850facdbe477.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
