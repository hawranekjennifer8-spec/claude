#!/bin/sh
# werkstatt52 – Konzeptseite. Echte Fotos des Betriebs liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/9ac10299-5290-4543-8bfc-95d03ea652d9.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip "werkstatt52/*" -d /tmp/s
cp -r /tmp/s/werkstatt52/img .
ls img | wc -l
