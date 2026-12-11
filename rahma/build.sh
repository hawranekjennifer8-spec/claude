#!/bin/sh
# Rahma Bedachung – Konzeptseite. Echte Fotos und Logo von rahma-bedachung.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/1c32e904-48a4-4a1f-9bdb-0c784d765db2.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
