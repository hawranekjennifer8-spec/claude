#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/2daa6eb0-abaa-4b41-b90c-18d58f629251.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
