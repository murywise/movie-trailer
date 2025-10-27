#\!/bin/bash

# List of files to fix
FILES=$(find src -name "*.js" -exec grep -l "\\\!" {} \;)

# Loop through each file and fix the backslash issue
for file in $FILES; do
  echo "Fixing $file"
  # Replace \\! with \! in the file
  sed -i 's/\\\!/\!/g' "$file"
done

echo "All files fixed\!"
