#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/861970ed-f699-431d-96b6-7164b3c69cf0.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
