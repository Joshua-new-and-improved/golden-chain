cd /home/claude/vid/e2
export NUMBA_NUM_THREADS=1 OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
(python3 make3.py r 0 400 s1.mp4; python3 make3.py r 850 1270 s3.mp4) > r1.log 2>&1 &
(python3 make3.py r 400 850 s2.mp4; python3 make3.py r 1270 1694 s4.mp4) > r2.log 2>&1 &
wait
echo ALL > r3.done
