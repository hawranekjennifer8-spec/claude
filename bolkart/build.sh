#!/bin/sh
# BLG Bolkart Garten- und Landschaftsbau – Konzeptseite. Echte Fotos und Logo von garten-landschaftsbau-bolkart.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/667e0e63-75a8-4a2d-9b2a-ce9baf733c5c.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
