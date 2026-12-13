#!/bin/sh
# Jacobi Holzbau GmbH – Konzeptseite. Echte Fotos von dach-mainz.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/08b586a5-bafd-41dc-bd8f-c1abb8685d75.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
