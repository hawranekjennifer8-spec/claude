#!/bin/sh
# wenzel – Konzeptseite. Echte Fotos des Betriebs liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0ced4c36-765d-4af0-a9e6-59e16056c568.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip "wenzel/*" -d /tmp/s
cp -r /tmp/s/wenzel/img .
ls img | wc -l
