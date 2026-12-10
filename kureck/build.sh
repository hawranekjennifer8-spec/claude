#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/fd25da5a-6634-459b-a245-de33e2b61432.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
