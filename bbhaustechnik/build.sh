#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/cf0d73c0-c2c5-44f7-a5b1-efc19c0cea36.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
