#!/bin/sh
# Baumpflege Antoine Demoux – Konzeptseite. Echte Fotos und Logo von baumpflege-demoux.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/d9323b2e-de34-4b7f-82eb-0f399349d944.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
