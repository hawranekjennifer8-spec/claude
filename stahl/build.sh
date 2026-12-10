#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e14ba9c3-7b98-4348-aa5a-c934a40d9a11.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
