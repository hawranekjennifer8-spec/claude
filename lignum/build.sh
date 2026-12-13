#!/bin/sh
# lignum³ zimmerei u. schreinerei gmbh – Konzeptseite. Echte Fotos von lignumhochdrei.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/d68490eb-885a-4a5a-a7cc-0b0ce8923cc4.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
