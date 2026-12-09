#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/ad44b574-3744-42a0-9500-ec90b0bf4faf.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
