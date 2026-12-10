#!/bin/sh
set -e
curl -sSL "https://d2ol7oe51mr4n9.cloudfront.net/user_3DwQyx0Gmhz59plV9eJMlvUOn5h/fa71cd2e-3218-4dd3-91ec-37a83260b515.zip" -o /tmp/site.zip
unzip -o -q /tmp/site.zip
ls | wc -l
