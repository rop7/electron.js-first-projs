#!/bin/bash

# Define the path to your package.json
PACKAGE_JSON_PATH="package.json"

# Check if package.json exists
if [[ ! -f "$PACKAGE_JSON_PATH" ]]; then
  echo "Error: $PACKAGE_JSON_PATH not found."
  exit 1
fi

# Read the version field from package.json
current_version=$(jq -r '.version' "$PACKAGE_JSON_PATH")

# Check if version was found
if [[ -z "$current_version" ]]; then
  echo "Error: Version field not found in $PACKAGE_JSON_PATH."
  exit 1
fi

echo "Current version: $current_version"

# Increment the patch version by 1
IFS='.' read -r -a version_parts <<< "$current_version"
version_parts[2]=$((version_parts[2] + 1))
new_version="${version_parts[0]}.${version_parts[1]}.${version_parts[2]}"
echo "New version: $new_version"

# Read the inst field from package.json
current_inst=$(jq -r '.inst' "$PACKAGE_JSON_PATH")

# Check if inst was found
if [[ -z "$current_inst" ]]; then
  echo "Error: Inst field not found in $PACKAGE_JSON_PATH."
  exit 1
fi

# Create the new inst command
new_inst="killall -9 rsp.wifiman.bin; sudo apt remove rsp.wifiman -y --purge; sudo dpkg -i dist/rsp.wifiman_${new_version}_amd64.deb || true"

# Update all occurrences of the current version and the inst field in package.json
sed -i "s/\"version\": \"$current_version\"/\"version\": \"$new_version\"/g" "$PACKAGE_JSON_PATH"
sed -i "s|\"inst\": \"$current_inst\"|\"inst\": \"$new_inst\"|g" "$PACKAGE_JSON_PATH"
sed -i "s/$current_version/$new_version/g" "$PACKAGE_JSON_PATH"

echo "Updated package.json with new version and inst field."
