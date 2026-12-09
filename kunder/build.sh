#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/104d0ee1-9025-4b64-a08a-feb8e6dbb061.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
