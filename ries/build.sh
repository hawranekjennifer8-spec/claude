#!/bin/sh
# UR Uwe Ries – Konzeptseite. Echte Fotos, Gartenpläne und Logo von uweries.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/84a480ae-9a7d-44cf-a1e6-5105bdf3439e.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
