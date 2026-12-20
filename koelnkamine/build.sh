#!/bin/sh
# koelnkamine – Konzeptseite. Echte Fotos des Betriebs liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/84323a7c-d1b9-4249-8087-b936184c9f19.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip "koelnkamine/*" -d /tmp/s
cp -r /tmp/s/koelnkamine/img .
ls img | wc -l
