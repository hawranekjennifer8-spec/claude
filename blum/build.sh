#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/4002d392-7818-473c-9f97-a6df3bd2a356.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
