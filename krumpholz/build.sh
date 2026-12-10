#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/a7eaa741-276b-4fff-88e4-982e0e35edd0.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
