#!/bin/sh
# Schön Bedachungen – Konzeptseite. Echte Fotos und Logo von schoen-bedachungen.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/7f8f69b7-af52-4a49-b21d-60d07b8e4b5b.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
