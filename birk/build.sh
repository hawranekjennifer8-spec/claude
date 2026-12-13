#!/bin/sh
# W. Birk Baudekoration GmbH – Konzeptseite. Echte Fotos von birk-baudekoration.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/495c3eac-c628-4c5a-aca9-b53f51d1582d.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
