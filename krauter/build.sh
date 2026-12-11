#!/bin/sh
# Krauter Dekorationsmaler und Stuckateur – Konzeptseite. Echte Fotos und Logo von krauter-mainz.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/1f7258fb-76dd-4e7c-adb9-38473193f573.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
