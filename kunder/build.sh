#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/4e5be440-8514-4eb8-84f4-a2fcee1cdea8.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
