#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/f6078745-a01f-4fe9-8fa2-bd4b914785c4.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
