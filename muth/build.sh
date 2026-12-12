#!/bin/sh
# Muth Malerbetrieb – Konzeptseite. Echte Fotos von muth-malerbetrieb.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0d5a60be-4e97-4fb6-861c-12f56f03642c.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
