Happy 3rd Monthsary, Wifey 💗 — website
========================================

HOW TO OPEN
-----------
Double-click "index.html" — that's it!

Note: keep the whole folder together (index.html, css, js, assets).
The page needs them all in the same place.

THE DESIGN — "golden hour" (same layout, cinematic light)
---------------------------------------------------------
This keeps the exact same layout as the letter/scrapbook version —
envelope intro, hero, counter, featured photo, polaroid wall, archive,
reasons, letters, closing — but re-lit like JVKE's "golden hour":

- A deep midnight page base (like the JVKE "golden hour" music video),
  with warm amber/gold glows and cream text on top
- A sunset gradient sky in the hero: deep plum at the top, then rose,
  amber and gold
- A big glowing sun sitting on the horizon behind the hero
- Golden dust drifting upward, film grain and a warm light-leak layer
- Floating polaroids tucked around the hero, all with washi tape
- A sealed ENVELOPE on the intro — tap it (or the button) and the flap
  opens before the page fades in
- A "cassette" music player in the top bar — reels spin while playing
- Cinematic light-leak glare that follows your cursor across photos
- A sun-glow that follows the cursor on desktop
- Little extras: scroll progress line, blur-in reveals, hearts that burst
  when you tap "Send golden hearts"

The song starts automatically after you open the envelope.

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

These make up the sideways archive ("Every frame we've kept").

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
envelope intro. If the browser blocks autoplay, tap the music button once.

NAVIGATION (the bottom dock)
----------------------------
The floating dock at the bottom of the screen has four links:

    Home   -> the intro / hero
    Story  -> the featured photo section
    Frames -> the month-three polaroid wall
    Letter -> the letters

- The active link is filled in terracotta and follows your scroll.
- The dock hides while scrolling down and returns when you scroll up.
- On phones it becomes a full-width row of four icons.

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
- The intro card says "Three Months" and "for my wifey"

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
