#!/bin/sh
# Laubenheimer Fliesenverlegung (Oppenheim) – Konzeptseite. Echte Fotos von laubenheimer-fliesen.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/454d485e-f99d-439d-ba89-0627b64a600c.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls img | wc -l
