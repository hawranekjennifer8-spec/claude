#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/2ed24b03-99ae-4379-b6e5-f901e2eebfaa.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
