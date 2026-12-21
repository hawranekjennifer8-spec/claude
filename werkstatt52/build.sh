#!/bin/sh
# werkstatt52 – Konzeptseite. Echte Fotos des Betriebs liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/7c1c4fd4-e341-4240-a998-a9d2cf25d7c0.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip "werkstatt52/*" -d /tmp/s
cp -r /tmp/s/werkstatt52/img .
ls img | wc -l
