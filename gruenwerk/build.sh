#!/bin/sh
# Grünwerk Gartenplanung + Gestaltung – Konzeptseite. Echte Fotos und Logo liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/6f466a11-4cc5-4cea-902c-60cdfdfbc44e.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
