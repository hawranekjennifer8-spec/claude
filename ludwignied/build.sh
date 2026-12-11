#!/bin/sh
# Ludwig + Nied – Konzeptseite. Echte Fotos und Logo von ludwig-nied.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0d5e17b4-5f37-43a7-b1e5-ed13d76186e5.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
