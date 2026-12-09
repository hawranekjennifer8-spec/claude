#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/04450a21-7004-4e3d-9b80-e71ccc18cee7.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
