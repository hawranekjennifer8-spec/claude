#!/bin/sh
# Tischlerei Wolfgang Lang – Konzeptseite. Echte Fotos von tischlerei-lang.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/f2864a89-488e-4f8b-b2f8-2dd7d2978754.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
