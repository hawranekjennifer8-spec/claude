#!/bin/sh
# Schreinerei Geyer – Konzeptseite. Echte Fotos von geyer-da.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/6577e954-1a74-44c3-97b9-685b182ca230.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
