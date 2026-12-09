#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/44add2ce-6a37-4450-9df3-031b06e742c1.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
