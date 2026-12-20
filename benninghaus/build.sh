#!/bin/sh
# benninghaus – Konzeptseite. Echte Fotos des Betriebs liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e2b6b7b5-68a3-4a89-9f9e-bddfe75a7fb2.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip "benninghaus/*" -d /tmp/s
cp -r /tmp/s/benninghaus/img .
ls img | wc -l
