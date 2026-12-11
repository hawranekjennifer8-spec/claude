#!/bin/sh
# Rahma Bedachung – Konzeptseite. Echte Fotos und Logo von rahma-bedachung.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/4e2fcfa4-947e-4ea2-af3a-775c851f4a02.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
