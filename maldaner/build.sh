#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/5000f166-3a73-474c-9aae-7e86fee8fddf.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
