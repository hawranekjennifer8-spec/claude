#!/bin/sh
# Naturstein Exklusiv (Alfred Graf GmbH) – Konzeptseite. Echte Fotos und Logo von alfred-graf.com liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/15862e30-bdcd-453e-89b3-480df838c2c3.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
