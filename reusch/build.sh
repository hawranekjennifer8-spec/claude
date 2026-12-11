#!/bin/sh
# Reusch Holzbau – Konzeptseite. Echte Fotos und Logo von reusch-holzbau.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/85fc90a3-6cce-441a-b225-7e14a31f4cd7.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
