#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/07d694ac-19b2-40e7-9c11-29aeebfcac89.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
