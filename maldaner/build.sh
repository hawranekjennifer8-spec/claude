#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/1cfa9bfc-8482-4842-9f60-3021eab0df35.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
