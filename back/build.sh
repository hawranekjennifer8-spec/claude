#!/bin/sh
# Back Treppenstudio – Konzeptseite. Echte Fotos und Logo von treppen-back.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e1b334da-d6a5-4774-af34-19b4f0f32925.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
