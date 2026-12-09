#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/a15988d1-1418-44df-a373-910caa9fb98b.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
