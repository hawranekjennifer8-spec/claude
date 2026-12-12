#!/bin/sh
# Muth Malerbetrieb – Konzeptseite. Echte Fotos von muth-malerbetrieb.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/2fe18619-f6e4-4d83-9d63-23494ccc1032.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
