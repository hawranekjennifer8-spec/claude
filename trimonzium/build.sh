#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/6ff75fce-2655-4027-b3fc-e65e0da862ff.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
