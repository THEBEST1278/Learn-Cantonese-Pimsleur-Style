# Learn Cantonese by Ear

*用耳仔學廣東話*

A free, audio-first course in **Cantonese** (廣東話, as spoken in Hong Kong, written the way people say it,
in traditional characters) for English speakers. It works like Pimsleur and Anki combined: **you learn by
listening and speaking, with no reading required at the start**. And because Cantonese lives or dies by
its tones, **the tones are trained from the first day**.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Mandarin by Ear: the same method and engine, adapted for the six tones of Cantonese.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **Every day, a few minutes: Listen › Hear the tone.** Name the tone you hear.
4. **From the first week: Letters.** Jyutping, the spelling of Cantonese sounds, and the tone chart.

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The tones

Every syllable of Cantonese has one of six tones: *si1* 詩 a poem, *si2* 史 history, *si3* 試 to try, *si4* 時
time, *si5* 市 a market, *si6* 事 a matter. The course treats the tone as part of every word:

- **Colour.** Every Jyutping syllable, everywhere in the app, is in its tone's colour: 1 red, 2 amber,
  3 green, 4 blue, 5 purple, 6 grey. In the tone tools the characters are coloured too. Each tone also has
  a little drawing of its pitch.
- **Listen › Hear the tone** (the main tone drill): name the tone of a word; name both tones of a
  two-syllable word; or pick which of two or three words you heard, when only the tone is different (*maai5*
  to buy / *maai6* to sell; *hai2* to be at / *hai6* to be). Get it wrong and you hear your answer and the
  right one side by side. Scores are kept per tone, so the tone you miss comes up more.
- **Letters › Tones**: the six tones, a tone chart (*si*, *fan*, *ji*, *jau* in every tone), sets of words
  that differ only in tone, and more about tones: the numbers 3 9 4 0 5 2, clipped syllables, family words
  (*maa4 maa1*), changed tones (*gau6 nin2*) and the lazy sounds of everyday Hong Kong speech. Plus a drill
  for reading the tone numbers.
- **Tap any word** in the follow-along text: the word card takes it apart syllable by syllable (first sound
  + ending + tone) and says how the tone moves.

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Cantonese → English, trains the ear) and *How do you say…?* (English →
  Cantonese, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Ka Ming and
  Wing Yan ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up
  from its end, saying the line before you hear it, lines coming back at growing intervals, and the
  conversation again at the end.
- **Letters** teaches Jyutping ([app/letters.js](app/letters.js)): the six tones, the simple endings, the
  first sounds (*b p m f … gw kw, z c s j*), long *aa* and short *a*, the endings in *m n ng* and the ones
  cut off in *p t k*, each with a key word and what to do with your mouth. **Read** shows phrases you
  already know by ear, in characters only, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: the tones (above), sound pairs (long or
  short *a*, *ei* / *ai*, *yu* / *i*, *-t* / *-k*, *b* / *p*…) and new sentences made only of words you know.
- **Word families** (Words › Families): words that share a character. 電 electric: 電話 a phone (electric
  speech), 電車 a tram, 電視 television. Tapping a word also shows how it is built: 開心, happy, is to open
  the heart, and 唔該, please and thank you, is should not.
- **Songs:** a tone chant (*saam1 gau2 sei3 ling4 ng5 ji6*), 月光光 (Moonlight, the traditional lullaby), a
  counting chant, and Psalm 23:1–2 in the Chinese Union Version (1919), read in Cantonese.
- **Follow along:** while Cantonese plays, the characters and the Jyutping are shown with the word being
  spoken lit up. Tap a word to hear it on its own and see what it means.

### Spoken Cantonese, written down

Hongkongers speak Cantonese and learn to write in standard Chinese, which is closer to Mandarin. This course
writes what people say, the way they write it in messages, comics and advertisements: 佢係我嘅老師, not
他是我的老師. The Psalm is the one text in written Chinese.

### Jyutping

The Jyutping of every text is made by `tools/make_jyutping.py` (with
[ToJyutping](https://github.com/CanCLID/ToJyutping), which reads each character from the words around it),
checked by hand, and stored in `app/jyutping.js`. One syllable per character, separated by spaces, so each
syllable lines up with its character. Readings that were wrong, and words said with a changed tone (*jing2
soeng2*), are fixed in the `FIX` table in that tool.

### Words

Cantonese is written without spaces, and the computer voices cut it in odd places. The words you can tap are
the course's own: `tools/segment.py` cuts every text into the fewest words of
[app/lexicon.js](app/lexicon.js), and `tools/generate_audio.py` lays out the voices' timings by them.

### The voices

The computer voices are Microsoft's Hong Kong Cantonese neural voices, WanLung (called Ka Ming here) and
HiuGaai (Wing Yan), made with [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`).
They say the tones well. Recordings by native speakers are better still, and the app is built for them: see
below.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html); the
steps are in [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **The engine** works for Cantonese: six tones in colour everywhere, tone drills, computer voices (Ka Ming
  and Wing Yan), follow-along characters and Jyutping, native speaker audio, sync between devices.
- **A1, Units 1 to 32:** hello, getting by, numbers, money, want / have / can, question words, the tea
  restaurant, food, dim sum, the market, directions, getting around, arriving, the hotel, about you, family,
  free time, days, telling the time, weather, feelings, health, the phone, the city, faith, reactions,
  little words at the end (呀 啦 喎 咩), home, problems, opinions, work, describing things.
- **A2, Units 33 to 38:** what happened (咗 and 過), what will happen, doing it now (緊), comparing (過),
  and / but / because, telling a story.
- **Letters:** Jyutping in 8 groups (76 cards), the Tones page, Sounds and Read, a printable chart.
  **Listen:** Hear the tone, 15 sound pairs, new sentences in 38 sets. 12 word families and 63 word
  stories; four songs.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Cantonese the engine needs: codes, voices, Jyutping
app/jyutping.js           the Jyutping of every text (made by tools/make_jyutping.py)
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the words of the course and their meanings
app/letters.js          Jyutping and the six tones, for the Letters tab
app/tones.js            the tone chart, tone sets and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        how characters are built, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions and the tone tools (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`, in traditional characters, as people say it, with Chinese punctuation:

```js
I('want-tea', 'I want tea', '我要茶。'),
```

Then:

```sh
pip install edge-tts ToJyutping
python tools/make_jyutping.py         # Jyutping for the new phrase: check it, fix it in FIX if wrong
node tools/check_course.js          # catch mistakes: one syllable per character, real Jyutping, duplicates
python tools/segment.py             # how sentences are cut; words missing from app/lexicon.js
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
