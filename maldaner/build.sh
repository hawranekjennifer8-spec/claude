#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/4ca6be53-2884-49bc-acea-f112a1e4df32.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
