#!/bin/sh
# Metallbau Adolf Happ & Sohn GmbH – Konzeptseite. Echte Fotos von happ-metallbau.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0f5ac0a5-e2b0-4406-82d9-d239e7398b73.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
