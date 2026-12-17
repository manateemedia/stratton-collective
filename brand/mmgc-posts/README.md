Match My GC Facebook post graphics (1080 x 1080), built in code.

Setup: in this folder run `npm i @fontsource/poppins` and `pip install playwright` (Chrome at /usr/bin/google-chrome).
Make a batch: copy batch-dec19.py, change the posts, run it to write a .json, then
`python3 make-mmgc-posts.py batch.json && python3 render.py contact-sheet.png`. PNGs land in out/.
Looks: branded (9 AM), fun (12 PM), audience (5 PM). Rules and what has been used: Project doc claude/facebook-mmgc-posts.md.
mmgc-logo-circle.png was cut from Nicolette's own Dec 14 post graphics.
