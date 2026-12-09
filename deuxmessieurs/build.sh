#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/75af45e2-a5c8-4859-b887-1e676948f3cb.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
