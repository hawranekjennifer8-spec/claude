#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/734e6b94-be15-4843-bf73-91b4c9e25951.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
