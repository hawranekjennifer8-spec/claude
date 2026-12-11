#!/bin/sh
# Baumpflege Antoine Demoux – Konzeptseite. Echte Fotos und Logo von baumpflege-demoux.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/2976853f-318c-42d0-98ed-c3a5c0ac0371.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
