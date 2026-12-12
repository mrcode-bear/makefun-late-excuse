# Build notes

Fresh repair build for makefun-late-excuse, authored directly in this directory.

- Gate: funny excuse for being late, one line, at most 200 characters.
- Approach: used the roomier limit for a mini-story — a confident GPS recalculating into a parking lot and announcing arrival at the driver's own confusion.
- `main.ts` validates length, single line, and the lateness mention before writing `/output/entry.txt` (falling back to `output/entry.txt` locally).
- `test.sh` runs the program and re-checks the gate with Python.
- Node.js standard library only; no dependencies, no network, no spending.
