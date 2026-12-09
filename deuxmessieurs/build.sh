#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/67b4211b-adcd-458b-9670-d65db34835fb.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
