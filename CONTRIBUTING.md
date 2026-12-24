# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Cantonese:** the Cantonese people speak in Hong Kong today, in everyday situations, written the
  way they say it (佢係我嘅老師, not 他是我的老師), in traditional characters.
- **Characters and punctuation:** no spaces between characters; Chinese punctuation (，。？！). Write
  numbers in characters (三十, not 30), so every one has its Jyutping and tone. English words people really
  use (WhatsApp, OT) stay in English letters.
- **Jyutping:** leave `rom` out; run `python tools/make_jyutping.py`, then read the new lines in
  `app/jyutping.js`. Wrong readings and changed tones go in its `FIX` table. Tones must be right: they are
  the hardest part of Cantonese, and learners copy what they see.
- **Words:** a new word goes in `app/lexicon.js` with its meaning. Run `python tools/segment.py` to see how
  every sentence is cut into words.
- **Notes:** a note can have Cantonese in [brackets]; the Cantonese voice says it. Don't write Jyutping in a note (the
  English voice can't say it).
- **Check your work:** `node tools/check_course.js` catches duplicates, a syllable count that does not
  match the characters, Jyutping that is not real Jyutping and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
