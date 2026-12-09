#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/c87c30d4-8954-4f09-8ec5-7db2aa47531c.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
