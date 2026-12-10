#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/87b53ebb-ab51-4b65-a7ee-23e220189631.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
