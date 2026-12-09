# Credits

## Music

All tracks are CC0 (public domain) from OpenGameArt.org. Files in `src/assets/music/` are re-encoded
to mono 64 kbps MP3 and volume-matched; Candy Day has its 2.7 s silent tail trimmed so it loops cleanly.

| In the game | Track | Artist | Source |
|---|---|---|---|
| Map | Cozy Puzzle Title | MintoDog | https://opengameart.org/content/cozy-puzzle-title |
| Fetch (zones 1 and 5) | Cozy Puzzle In-Game 1 | MintoDog | https://opengameart.org/content/cozy-puzzle-in-game-1 |
| Puddle Hop (zones 2 and 6) | Candy Day | haruta | https://opengameart.org/content/candy-day |
| Rainy Day Sniffs (zones 3 and 7) | School Day (rain version) | KiluaBoy | https://opengameart.org/content/school-day-rain-sun-loop |
| Birthday Zoomies (zones 4 and 8) | Joyfully (loop version) | MintoDog | https://opengameart.org/content/joyfully |
| Map and Yard during Micah's Winter (Dec 1 to Jan 6) | Cheerful Christmas Time | Tarush Singhal | https://opengameart.org/content/cheerful-christmas-time |
| Everywhere, when Settings > Relax music is on | Hush Hamlet (loop version) | Zane Little Music | https://opengameart.org/content/hush-hamlet |
| Grace's Room in the Yard (`bedroom-lofi.mp3`) | Chill lofi inspired (loop edit) | omfgdude, loop edit by qubodup | https://opengameart.org/content/chill-lofi-inspired-loop-edit |

## Sounds

| In the game | Sound | Artist | Source |
|---|---|---|---|
| Rain on the Living Room window (`src/assets/ambience/rain.mp3`) | Rain (loopable) #3, cross-faded into a 43 s loop | ylmir | https://opengameart.org/content/rain-loopable |
| Match notes, combo runs, level start, sleepy lose tune (`sfx/note.wav`), win sweep (`sfx/run.wav`) | Children's Xylophone | AntumDeluge | https://opengameart.org/content/childrens-xylophone |
| Match pop, picking a piece (`sfx/pop.wav`) | Pop Sounds | cogitollc | https://opengameart.org/content/pop-sounds |
| New power-up (`sfx/squeak.wav`) | Squeak Toy Sounds | bart | https://opengameart.org/content/squeak-toy-sounds |
| Micah's bark (`sfx/bark.wav`) | Dog Barking (mono) | HaelDB | https://opengameart.org/content/dog-barking-mono |
| Swap that doesn't match, Micah's "hmph" (`sfx/grunt.wav`) | Dog Grunt | qubodup | https://opengameart.org/content/dog-grunt |
| Goal done (`sfx/kalimba.wav`) | Kalimba (two notes) | railkill | https://opengameart.org/content/kalimba-two-notes |
| Stars and win (`sfx/bell.wav`) | Bell Dings/Chimes | PWL | https://opengameart.org/content/bell-dingschimes |
| Swap, Zoomies (`sfx/slide.wav`), biscuits (`sfx/chips.wav`) | Casino Audio | Kenney | https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips |
| Menu taps (`sfx/click.wav`) | Interface Sounds | Kenney | https://opengameart.org/content/interface-sounds |

Sound effects in `src/assets/sfx/` are all CC0, trimmed, faded and loudness-matched to mono 32 kHz WAV
(WAV so they play with no delay). Until they load, or if they can't, `src/sound.ts` plays its own soft
synthesized versions.

If a track can't load (an old browser, or offline before it was ever cached), the game plays its own
synthesized tunes from `src/sound.ts` instead.
