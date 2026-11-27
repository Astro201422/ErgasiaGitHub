#!/bin/bash
# Δημιουργεί το τοπικό repository με 2 commits.
# Εκτέλεση στο Git Bash, μέσα στον φάκελο todo-list:  bash run-me.sh
set -e

if [ -d .git ]; then echo "Υπάρχει ήδη repository εδώ. Σταματάω."; exit 1; fi

git init -b main

# Commit 1: αρχικά αρχεία
git add index.html style.css script.js
git commit -m "Initial version: basic to-do list"

# Commit 2: νέα λειτουργία + README
cp _update/script.js script.js
cp _update/README.md README.md
rm -r _update
git add script.js README.md
git commit -m "Add clear completed button and README"

git log --oneline
echo
echo "Έτοιμο! Τώρα κάνε push (δες τις οδηγίες)."
