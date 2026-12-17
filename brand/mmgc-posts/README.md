Match My GC Facebook post graphics (1080 x 1080), built in code.

Setup: in this folder run `npm i @fontsource/poppins` and `pip install playwright` (Chrome at /usr/bin/google-chrome).
Make a batch: copy batch-dec19.py, change the posts, run it to write a .json, then
`python3 make-mmgc-posts.py batch.json && python3 render.py contact-sheet.png`. PNGs land in out/.
Looks: branded (9 AM), fun (12 PM), audience (5 PM). Rules and what has been used: Project doc claude/facebook-mmgc-posts.md.
mmgc-logo-circle.png was cut from Nicolette's own Dec 14 post graphics.

## Photo posts (from Dec 19, 2026)
Every MMGC post now uses a real Unsplash photo (images.unsplash.com, free license). Generator: make-mmgc-photo-posts.py
(looks pbranded, pfun, paudience, xmas). Photos are downloaded to /home/claude/photos/<id>.jpg first.
batch-photo.py = Dec 19-26 (9 AM, 12 PM Christmas, 5 PM), batch-7pm.py = 7 PM "question we get" posts.
MMGC posts 4 a day: 9 AM, 12 PM, 5 PM, 7 PM Central.
