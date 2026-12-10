#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/0ca4e418-34d0-464b-9a85-38b985b8b9fe.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
