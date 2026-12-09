#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/4975cf49-92e5-4296-a108-8beb7e8af2a8.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
