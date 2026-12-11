#!/bin/sh
# Jung und Sohn – Konzeptseite. Echte Fotos und Logo von jungundsohn.de liegen als Zip auf dem Higgsfield-CDN.
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e3c272d0-d6b4-474a-992c-31e6ed15905e.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
