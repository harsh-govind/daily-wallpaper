web: MALLOC_ARENA_MAX=2 MALLOC_TRIM_THRESHOLD_=131072 MALLOC_MMAP_THRESHOLD_=131072 NODE_OPTIONS="--max-old-space-size=240 --max-semi-space-size=8" node_modules/.bin/next start -p $PORT
release: node_modules/.bin/prisma migrate deploy
