#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/94301725-b44d-49e8-9710-5c3b8f91ca6e.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
