#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/4c9886d1-ddf9-498e-8a16-921314a03ce0.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
