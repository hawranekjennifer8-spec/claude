#!/bin/sh
# bredenbruecher – Konzeptseite. Echte Fotos des Betriebs liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/aeebef94-c65f-4ca2-9f78-837fbf7166d8.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip "bredenbruecher/*" -d /tmp/s
cp -r /tmp/s/bredenbruecher/img .
ls img | wc -l
