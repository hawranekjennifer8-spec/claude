#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/5fc875e2-f68e-4f26-acc3-1fcb60377c63.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
