#!/bin/sh
# Elektro Hinnenberg – Konzeptseite. Echte Fotos von hinnenberg.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/b678a2d5-3342-47b3-842e-e233efd00a9e.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
