#!/bin/sh
# Naturstein Exklusiv (Alfred Graf GmbH) – Konzeptseite. Echte Fotos und Logo von alfred-graf.com liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/2984d10c-d029-4a5b-ae41-d572255247e2.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
