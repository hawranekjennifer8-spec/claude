#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/4a0911ca-254b-4dd4-a022-52fbded91129.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
