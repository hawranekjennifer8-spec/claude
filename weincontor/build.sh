#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/3782d0d2-c3ef-4a20-952e-463a9f77c0ce.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
