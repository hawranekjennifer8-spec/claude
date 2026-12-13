#!/bin/sh
# Parkett Nawrocki – Konzeptseite. Echte Fotos von parkett-nawrocki.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e3288d6e-9dd6-4721-9333-d012b567b977.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
