#!/bin/sh
# Fliesen Conrad – Konzeptseite. Echte Fotos von fliesen-conrad.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/c98c2c68-9e81-4348-8536-a53f27ba6318.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
