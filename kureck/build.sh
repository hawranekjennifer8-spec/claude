#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/5cf44a41-cfc0-42f1-bdc0-e60f8199b855.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
