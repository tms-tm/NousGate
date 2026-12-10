#!/bin/sh
# Compiles every .java file under src into out. Works from any folder.
cd "$(dirname "$0")" || exit 1
rm -rf out
find src -name "*.java" > sources.txt
javac -encoding UTF-8 -d out @sources.txt || { echo "Build failed."; exit 1; }
echo "Build OK."
