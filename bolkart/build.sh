#!/bin/sh
# BLG Bolkart Garten- und Landschaftsbau – Konzeptseite. Echte Fotos und Logo von garten-landschaftsbau-bolkart.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/f3c88bcf-e86c-405c-a330-f1e381f6e03f.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
