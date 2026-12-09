#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/527c2ff5-b60e-4253-afce-a4f21e917672.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
