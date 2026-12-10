#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/ab2e4169-6991-4bf8-aa0f-2dc26ac47a70.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
