#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/805c763f-5c6f-4b44-bd67-9ba2711a05c4.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
