#!/bin/sh
# Heidinger – Malermeister und Gutachter – Konzeptseite. Echte Fotos und Logo liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/1cbe6600-337e-4202-b90b-447a922be91c.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
