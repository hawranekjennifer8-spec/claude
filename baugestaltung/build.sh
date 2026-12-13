#!/bin/sh
# Schreinerei & Baugestaltung am hof GmbH – Konzeptseite. Echte Fotos von baugestaltung.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/6832c400-94e1-4690-96f4-74a0a5a7c517.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
