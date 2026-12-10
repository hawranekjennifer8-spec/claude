#!/bin/sh
# DACHLAND GmbH – Konzeptseite. Echte Fotos und Logo von dachland.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/67cc8e3f-36e9-4c0e-93c2-a2dda259aebf.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
