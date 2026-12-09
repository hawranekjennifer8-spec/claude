#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0b548e1b-9fa3-407e-84f8-ee546cbee13f.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
