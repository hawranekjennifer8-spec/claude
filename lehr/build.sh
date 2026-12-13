#!/bin/sh
# Metallbau Lehr GmbH – Konzeptseite. Echte Fotos von metallbau-lehr.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/452e7710-9861-4a44-9027-fc952d0f6416.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
