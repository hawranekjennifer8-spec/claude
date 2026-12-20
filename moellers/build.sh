#!/bin/sh
# moellers – Konzeptseite. Echte Fotos des Betriebs liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/5aab4cca-fb3e-4f9a-8024-8ccec9c48eeb.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip "moellers/*" -d /tmp/s
cp -r /tmp/s/moellers/img .
ls img | wc -l
