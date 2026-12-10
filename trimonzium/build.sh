#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/1df282c7-deb9-4ae2-8118-2b56a39a161b.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
