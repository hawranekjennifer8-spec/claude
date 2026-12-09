#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/c09b0034-61b2-4b7b-a3f2-64ea813f748b.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
