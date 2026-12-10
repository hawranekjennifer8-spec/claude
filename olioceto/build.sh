#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/b4e5dde2-8927-4410-93a1-7d756dad65d4.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
