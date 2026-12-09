#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/757a06b0-03b9-44e4-98b4-dde5a405d66a.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
