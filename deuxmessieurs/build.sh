#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/86d7ce83-1e60-44b4-a1dc-5743bc30bec6.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
