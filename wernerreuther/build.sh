#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/e46c7d36-4759-4835-bfde-301f3f667304.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
