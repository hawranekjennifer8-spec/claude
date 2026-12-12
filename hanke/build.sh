#!/bin/sh
# Hanke GmbH – Konzeptseite. Echte Fotos von schreinereihanke.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/fcea7e96-e51e-47f5-ace8-0235676d9cdc.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
