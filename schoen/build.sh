#!/bin/sh
# Schön Bedachungen – Konzeptseite. Echte Fotos und Logo von schoen-bedachungen.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/9a14d362-10ae-42b7-ab69-ac7770219cc3.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
