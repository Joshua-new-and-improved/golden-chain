cd /home/claude/vid/e2
for n in reader bound priest orant orantm judge guard torch; do python3 cast.py $n; done > cast.log 2>&1
echo ALL >> cast.log
