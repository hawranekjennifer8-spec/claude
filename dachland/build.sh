#!/bin/sh
# DACHLAND GmbH – Konzeptseite. Echte Fotos und Logo von dachland.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0c7ee6c7-3078-4443-aa52-7d97c3a23bb6.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
