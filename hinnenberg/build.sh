#!/bin/sh
# Elektro Hinnenberg – Konzeptseite. Echte Fotos von hinnenberg.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/c751afd3-7ba9-445a-81b9-47d2db7ebbe3.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
