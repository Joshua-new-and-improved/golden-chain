#!/bin/sh
# Files and their order: build_order.txt. Packs: see PACKS in build.py (+ packs_extra.json).
# gen_weeks.py resolves the Bible Weeks references against the Douay-Rheims JSON first.
cd /home/claude/gc && python3 gen_weeks.py && python3 gen_year.py >/dev/null && node gen_exg_index.js && python3 build.py && node minify.js
