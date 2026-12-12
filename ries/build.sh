#!/bin/sh
# UR Uwe Ries – Konzeptseite. Echte Fotos, Gartenpläne und Logo von uweries.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/08b3113f-5a63-42f6-8289-566921c4ed44.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
