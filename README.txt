Happy 3rd Monthsary, Wifey 💗 — website
========================================

HOW TO OPEN
-----------
Double-click "index.html" — that's it!

Note: keep the whole folder together (index.html, css, js, assets).
The page needs them all in the same place.

THE DESIGN — "golden hour", laid out like a magazine issue
------------------------------------------------------------
The layout is its own now (not the letter/scrapbook order of wifey 1
and 2), and it is lit like JVKE's "golden hour":

- A split cover: the title on the left, one big cover photo on the
  right with two small prints tucked over its corner (below 600px the
  cover shrinks to a little print at the bottom)
- Then our favorite frame — the photo cut into a HEART (an SVG
  clip-path, so it stays a heart at any size) — on a frosted panel
  bleeding off the left edge, with the words beside it
- Then the live counter on a full-width dusk band — deep plum, gold
  numbers, no card — like the light after sunset
- The month-three wall is a masonry collage (varying photo heights)
  that fits as many 230px columns as the screen allows — 4 on a laptop,
  3 on a tablet, 2 down to the smallest phone — and each caption flows
  under its photo at its own length instead of being cut off
- Chapter headings are left-aligned with a thin rule above them, and
  the reasons are a single ruled list instead of a two-column grid
- The archive is a contact sheet — six square frames per row (fewer on
  smaller screens) instead of the sideways filmstrip
- A page-wide "sun haze": honey, peach and rose light drifting behind
  everything, with big soft bokeh blooms and a faint prism streak
- Frosted-glass panels for the photos, letters and dock — thin light
  edge, warm shadow, rounded corners (no paper, tape or film-strip cue)
- Molten gradient type: italic words and the big hero "Three" are filled
  with a copper-to-gold wash instead of a flat colour
- A full sunset sky in the hero: deep plum at the top, then rose,
  coral, amber and gold, with a big glowing sun on the horizon
- Golden dust drifting upward, film grain and a warm light-leak layer
- An intro with the same title-card layout as the other two (credit at
  the top, one centered icon, a line, the button, date at the bottom) —
  but the icon is a glowing, tappable SUN instead of an envelope or a
  film reel: tap it (or the button) and the page fades in
- A "cassette" music player in the top bar — reels spin while playing
- Cinematic light-leak glare that follows your cursor across photos
- A sun-glow that follows the cursor on desktop
- Little extras: scroll progress line, blur-in reveals, hearts that burst
  when you tap "Send golden hearts"

The song starts automatically after you tap the sun.

Our story so far
----------------
Started:       September 5, 2026 · 11:34 PM
3rd monthsary: December 5, 2026 · 11:34 PM

The live counter (days / hours / minutes / seconds) is calculated from
that start date in js/script.js:

    const START = new Date("2026-09-05T23:34:00+08:00").getTime();

Change that line only if the date ever needs to change.

PHOTOS
------
All the photos were copied into "assets" — nothing else to add.
To swap or add photos, drop files named photo1.jpg, photo2.png, etc.
into the "assets" folder and list them in CONFIG.photos in
js/script.js. .jpg, .png and .jpeg all work.

These make up the archive contact sheet ("Every frame we've kept").

THE MONTH-THREE POLAROID WALL
-----------------------------
The wall ("Month three, in golden light") is built from CONFIG.thirdPhotos
in js/script.js. It now points at the newest photos (third1…third37),
each with its own caption, so the page looks complete right away.

To use brand-new photos, either:

  1. Save them in "assets" as third1.jpg, third2.jpg, third3.jpg …
     and edit CONFIG.thirdPhotos to:

        thirdPhotos: [
          { file: "third1", caption: "Your caption here 💗" },
          { file: "third2", caption: "Another caption ✨" },
        ],

  2. Or just point each entry at any existing file name.

.jpg, .png and .jpeg all work. Empty/missing slots show a placeholder.

MUSIC — OUR MONTHSARY SONG
--------------------------
1. Put your song in the "assets" folder and name it exactly:

       assets\music.mp3

   (Overwrite the old file. The page reads music.mp3, so no code change
   is needed.)
2. Open js/script.js and edit CONFIG.music at the top so the cassette
   player shows the right name:

       music: {
         src: "assets/music.mp3",
         title: "Your Song Title",
         artist: "Artist Name",
       },

The player shows the title and artist, and the reels spin while the
song plays. If the file is missing, the player says "Add music.mp3"
instead of silently failing.

The song starts automatically after you press "Open it, Wifey Ko" on the
intro. If the browser blocks autoplay, tap the music button once.

NAVIGATION (the chapter bar)
----------------------------
Instead of a floating pill, the page uses a full-width chapter bar
pinned to the bottom edge, with four numbered chapters:

    01 Home   -> the intro / hero
    02 Story  -> the featured photo section
    03 Frames -> the month-three polaroid wall
    04 Letter -> the letters

- The active chapter is marked with a copper rule underneath.
- The bar hides while scrolling down and returns when you scroll up.
- On phones the numbers give way to small icons, but it stays the same
  flush, full-width bar.

To change a link, edit the <nav class="dock"> block in index.html and
the "data-section" values (they must match the section ids).

HOW TO EDIT THE LETTERS (in index.html)
----------------------------------------
- First letter  = short and sweet (visible right away)
- Second letter = the deeper one (hidden behind the
                  "Read the deeper one" button)

Single-clicking that button opens it and scrolls to the letter;
clicking "Hide it for now" closes it again.

OTHER EDITABLE TEXT (index.html)
--------------------------------
- Couple names: search for "Koni" and "Yana" (top bar, dock, footer,
  closing)
- Hero text, section titles, the six reason cards, endings
- Closing line says "See you on our 4th…" — update it next month
- The intro card says "Three months, Wifey ko" and "may sulat ako para sa'yo"

FILES
-----
    index.html      the whole page
    css/style.css   design / animations / responsive layout
    js/script.js    config, golden dust, galleries, lightbox, letters,
                    music, dock navigation, counters
    assets/         photos + music.mp3 (+ optional hero.mp4)

NOTE
----
The 1st and 2nd monthsary sites are still in the folders next to this
one ("MyWifey" and "MyWifey-2"), untouched.
