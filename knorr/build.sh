#!/bin/sh
# Knorr Grabdenkmale – Konzeptseite. Echte Fotos und Logo von knorr-grabdenkmale.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0e2ae54a-dfbb-4a0e-957f-d85509180494.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
