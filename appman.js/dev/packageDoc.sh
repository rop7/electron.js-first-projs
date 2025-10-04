#!/bin/bash

cd ..;

# Ensure the script stops if any command fails
set -e

# Check if package.json exists
if [[ ! -f package.json ]]; then
  echo "package.json not found!"
  exit 1
fi

# Move package.json to PACKAGE.md, overwriting if necessary
mv -f package.json PACKAGE.md

# Remove comments from package.json content and save to a new package.json
sed -E 's/\/\*.*\*\/|\/\/.*$//' PACKAGE.md > package.json

# Remove blank lines and leading/trailing spaces
sed -i '/^\s*$/d' package.json
sed -i 's/^\s*//' package.json
sed -i 's/\s*$//' package.json

echo "Comments removed and package.json updated successfully."