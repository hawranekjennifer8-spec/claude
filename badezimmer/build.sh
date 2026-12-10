#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/d50a28e6-eefc-4fcd-9fee-342a7e6fbb53.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
