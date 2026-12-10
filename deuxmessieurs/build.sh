#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e60a2938-0161-4858-877c-250cf49a3227.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
