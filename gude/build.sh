#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/f14ec0af-dbea-4512-bb2b-45b56770cede.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
