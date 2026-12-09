#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/7ca0d4a3-3cb9-4720-b0e1-a74e6171abfa.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
