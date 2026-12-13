#!/bin/sh
# Müller Metallbau – Konzeptseite. Echte Fotos von muellermetallbau.net liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/06872ec2-8303-4fd6-b825-232c60b6a04a.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
