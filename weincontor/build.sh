#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/44e82792-efa4-4e80-9dca-ef88400752d4.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
