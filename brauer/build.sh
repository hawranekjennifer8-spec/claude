#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/7e36251a-3a3d-4c83-afe5-e3fe258b030f.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
