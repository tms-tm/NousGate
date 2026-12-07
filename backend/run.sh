#!/bin/sh
# Builds, then starts NousGate. Works from any folder.
cd "$(dirname "$0")" || exit 1
./build.sh || exit 1
java -cp out core.Main
