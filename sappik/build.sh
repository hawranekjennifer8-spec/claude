#!/bin/sh
# Polsterei Werner Sappik – Konzeptseite. Echte Fotos von polsterei-sappik.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/a231f72c-064d-4cb2-b8bb-4b7ce5953f47.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
