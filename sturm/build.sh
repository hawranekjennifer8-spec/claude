#!/bin/sh
# Fliesen Sturm (Walluf) – Konzeptseite. Echte Fotos von fliesensturm.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e83baeb9-25ab-428e-a7bf-13a3554a276a.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
