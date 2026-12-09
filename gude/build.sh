#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/9e4e4cd6-a938-480b-b5a7-0a4067f21d33.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
