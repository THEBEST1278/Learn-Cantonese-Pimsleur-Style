# Checking the Cantonese: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Hong Kong actually say it this way?** The course teaches everyday spoken Cantonese,
   not textbook or written Chinese. If people would say it differently, change it.
2. **The Jyutping and the tones** in [app/jyutping.js](../app/jyutping.js). Tones matter most: learners copy
   them. Changed tones too: is it *fong4* or *fong2*?
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a tone wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `python tools/make_jyutping.py`, `node tools/check_course.js` and
`python tools/generate_audio.py`. A wrong Jyutping reading is fixed in the `FIX` table of
`tools/make_jyutping.py`.

Also worth a look:

- **Jyutping and the tones** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **The tone page** in [app/tones.js](../app/tones.js): the tone chart, the words that differ only in
  tone, the notes on tones, and the sound pairs.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): how words and characters are built.
- **Songs** in [app/songs.js](../app/songs.js): two chants written for the course, 月光光 and Psalm 23.
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).
- **The characters** used for spoken words: 嘅 啲 嚟 喺 㗎 咋 吖 喎 畀 瞓 攰 嬲 掂. Is any written another way?

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `yesterday` | 尋日 *cam4 jat6*: or 琴日 *kam4 jat6*? Which should come first? |
| `room`, `booked` | 房 *fong2* and 訂 *deng6*: is that how you say them when booking a room? |
| `welcome-hk` | 歡迎嚟香港: or 歡迎你嚟香港? |
| `have-wifi`, `wifi-password` | 無線上網: or do people just say WiFi? |
| `lift` | 升降機: taught as the word on signs, with *lip* mentioned. Enough? |
| `fish` | 魚 *jyu4*: or *jyu2* when it is food? |
| `cheaper` | 可唔可以平啲呀: what people say when bargaining? |
| `days` | 星期日: or 禮拜日? Should the course teach 禮拜 first? |
| `stop-here` | 前面有落: what you shout on a minibus? |
| `your-idea` | 是但 for "it's up to you": or does it sound rude to a stranger? |
| `make-yourself` | 當自己屋企得㗎喇: natural for "make yourself at home"? |
| `no-wonder` | 唔怪得: or 唔怪之得? |
| `the-end` | 故事講完喇: natural at the end of a story? |
| `particles` | The unit on 呀 啦 喎 咩 囉 㗎 咋 添 先 呢: are the feelings described right? |
| `tones` | The computer voice may say some changed tones another way (相 *soeng2*, 女 *neoi2*, 覺 *gaau3*): please listen for them. |
| `moon` | 月光光: is this the version you know? |
| `psalm` | Psalm 23:1–2 as in the Chinese Union Version: please check against your Bible, and the reading in Cantonese. |
