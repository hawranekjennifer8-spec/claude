#!/bin/sh
# Muth Malerbetrieb – Konzeptseite. Echte Fotos von muth-malerbetrieb.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/17378054-08ab-4f05-85ae-0b185786975d.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
