#!/bin/sh
# der-einbauschrank.de (LANGE Holz- und Raumgestaltung) – Konzeptseite. Echte Fotos, 3D-Zeichnungen und Logo liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/71d1b969-6a46-40b4-ad0a-72bc4e671364.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
