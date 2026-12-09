#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/2a7c77ad-3c96-4c95-82fb-7e6d4ea34462.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
