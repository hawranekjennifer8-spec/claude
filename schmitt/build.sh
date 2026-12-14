#!/bin/sh
# Möbelbau Schmitt (Bingen) – Konzeptseite. Echte Fotos von moebelbau-schmitt.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/680881bf-3d93-4fdd-9a6e-7c84b1e38688.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
