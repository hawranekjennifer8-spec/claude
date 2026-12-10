#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/c83cef51-4f33-4ad5-bc9c-c721a68e3ab3.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
