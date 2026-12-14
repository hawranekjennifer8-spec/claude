#!/bin/sh
# Merz Metallbau (Bad Kreuznach) – Konzeptseite. Echte Fotos von merz-metallbau.com liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/59b2fc4b-ea3d-44f6-9d65-31ed73372f0e.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
