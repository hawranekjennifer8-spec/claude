#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/60f422c1-a254-4c8b-882e-8b8dff4a5927.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
