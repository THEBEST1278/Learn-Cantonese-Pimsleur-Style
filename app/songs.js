// Songs for the Song tab. Only words that are free to use: chants written for this app, a traditional
// nursery rhyme, and two verses of a Psalm in a Bible translation from 1919. (A modern song needs its
// writer's permission; one without it can still be "words only", with sections: [], teaching its
// vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Chinese), en (meaning), gloss: [English, Chinese] pairs in English order, so
//             the meaning lights up word by word. rom (Jyutping) comes from app/jyutping.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: "tones",
    title: "三九四零五二",
    titleEn: "The six tone chant",
    artist: "A tone chant · written for this app",
    source: '',
    video: '',
    about: "Three, nine, four, zero, five, two: one number for each of the six tones, in order. Then little lines that play with them. Say them slowly, and draw each tone in the air with your hand.",
    sections: [
      { name: "Chant", lines: [
        { th: "三，九，四，零，五，二", en: "three, nine, four, zero, five, two", gloss: [["three", "三"], ["nine", "九"], ["four", "四"], ["zero", "零"], ["five", "五"], ["two", "二"]] },
        { th: "詩，史，試，時，市，事", en: "poem, history, try, time, market, matter", gloss: [["poem", "詩"], ["history", "史"], ["try", "試"], ["time", "時"], ["market", "市"], ["matter", "事"]] },
        { th: "分，粉，瞓，墳，奮，份", en: "divide, powder, sleep, grave, strive, portion", gloss: [["divide", "分"], ["powder", "粉"], ["sleep", "瞓"], ["grave", "墳"], ["strive", "奮"], ["portion", "份"]] },
        { th: "買魚，賣魚", en: "buy fish, sell fish", gloss: [["buy", "買"], ["fish", "魚"], ["sell", "賣"], ["fish", "魚"]] },
        { th: "落雨買魚，有雨有魚", en: "it rains and I buy fish; there is rain, there is fish", gloss: [["rains", "落雨"], ["buy", "買"], ["fish", "魚"], ["there is", "有"], ["rain", "雨"], ["fish", "魚"]] },
        { th: "湯好燙，糖好甜", en: "the soup is scalding, the sugar is sweet", gloss: [["the soup", "湯"], ["scalding", "好燙"], ["the sugar", "糖"], ["sweet", "好甜"]] },
      ] },
    ],
    words: [
      { id: "song-si-poem", en: "a poem", th: "詩" },
      { id: "song-tong-soup", en: "soup", th: "湯" },
      { id: "song-tong-sugar", en: "sugar", th: "糖" },
      { id: "song-tim-sweet", en: "sweet", th: "甜" },
    ],
    more: [
      { id: "song-jyu-rain", en: "rain", th: "雨" },
      { id: "song-si-try", en: "to try", th: "試" },
      { id: "song-tong-hot", en: "scalding hot", th: "燙" },
    ],
  },
  {
    id: "moon",
    title: "月光光",
    titleEn: "Moonlight",
    artist: "A lullaby · traditional",
    source: '',
    video: '',
    about: "The lullaby every Cantonese grandmother knows. The moon shines on the yard; little one, go to sleep. Tomorrow mum has rice to plant, and grandpa takes the cows up the hill.",
    sections: [
      { name: "Song", lines: [
        { th: "月光光，照地堂", en: "the moonlight shines on the yard", gloss: [["the moonlight", "月光光"], ["shines on", "照"], ["the yard", "地堂"]] },
        { th: "蝦仔你乖乖瞓落床", en: "little one, be good and lie down in bed", gloss: [["little one", "蝦仔"], ["be good", "乖乖"], ["lie down", "瞓落"], ["in bed", "床"]] },
        { th: "聽朝阿媽要趕插秧囉", en: "tomorrow morning mum must hurry to plant the rice", gloss: [["tomorrow morning", "聽朝"], ["mum", "阿媽"], ["must", "要"], ["hurry", "趕"], ["plant the rice", "插秧"]] },
        { th: "阿爺睇牛佢上山崗", en: "grandpa minds the cows, up on the hill", gloss: [["grandpa", "阿爺"], ["minds", "睇"], ["the cows", "牛"], ["up on", "上"], ["the hill", "山崗"]] },
      ] },
    ],
    words: [
      { id: "song-moonlight", en: "moonlight", th: "月光" },
      { id: "song-good-child", en: "good, well behaved (a child)", th: "乖" },
      { id: "song-tomorrow-morning", en: "tomorrow morning", th: "聽朝" },
      { id: "song-cow", en: "a cow", th: "牛" },
    ],
    more: [
      { id: "song-shine", en: "to shine on", th: "照" },
      { id: "song-hurry", en: "to hurry, to rush", th: "趕" },
      { id: "song-hill", en: "a hill", th: "山崗" },
    ],
  },
  {
    id: "count",
    title: "一二三四五",
    titleEn: "One, two, three, four, five",
    artist: "A counting chant · written for this app",
    source: '',
    video: '',
    about: "Count up and back down with a clap on every number. Listen for the ones cut short: one, six, seven, eight and ten.",
    sections: [
      { name: "Chant", lines: [
        { th: "一，二，三，四，五", en: "one, two, three, four, five", gloss: [["one", "一"], ["two", "二"], ["three", "三"], ["four", "四"], ["five", "五"]] },
        { th: "六，七，八，九，十", en: "six, seven, eight, nine, ten", gloss: [["six", "六"], ["seven", "七"], ["eight", "八"], ["nine", "九"], ["ten", "十"]] },
        { th: "十，九，八，七，六", en: "ten, nine, eight, seven, six", gloss: [["ten", "十"], ["nine", "九"], ["eight", "八"], ["seven", "七"], ["six", "六"]] },
        { th: "五，四，三，二，一", en: "five, four, three, two, one", gloss: [["five", "五"], ["four", "四"], ["three", "三"], ["two", "二"], ["one", "一"]] },
        { th: "我哋一齊數一數", en: "let's count together", gloss: [["let's", "我哋"], ["count", "數一數"], ["together", "一齊"]] },
      ] },
    ],
    words: [
      { id: "song-count-v", en: "to count", th: "數" },
    ],
  },
  {
    id: "psalm",
    title: "耶和華是我的牧者",
    titleEn: "The Lord is my shepherd",
    artist: "Psalm 23:1–2 · Chinese Union Version (1919)",
    source: '',
    video: '',
    about: "The first two verses of Psalm 23 in the Chinese Union Version, the way it is read aloud in Hong Kong churches. This is written Chinese, so some small words are different from the ones you say: 是 is 係, 我的 is 我嘅, and 在 is 喺.",
    sections: [
      { name: "Verse 1", lines: [
        { th: "耶和華是我的牧者", en: "the Lord is my shepherd", gloss: [["the Lord", "耶和華"], ["is", "是"], ["my", "我的"], ["shepherd", "牧者"]] },
        { th: "我必不致缺乏", en: "I shall not want", gloss: [["I", "我"], ["shall", "必"], ["not", "不致"], ["want", "缺乏"]] },
      ] },
      { name: "Verse 2", lines: [
        { th: "他使我躺臥在青草地上", en: "he makes me lie down in green pastures", gloss: [["he", "他"], ["makes", "使"], ["me", "我"], ["lie down", "躺臥"], ["in", "在"], ["green", "青"], ["pastures", "草地"]] },
        { th: "領我在可安歇的水邊", en: "he leads me beside still waters", gloss: [["leads", "領"], ["me", "我"], ["still", "可安歇的"], ["waters", "水邊"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord (Jehovah)", th: "耶和華" },
      { id: "song-shepherd", en: "a shepherd", th: "牧者" },
      { id: "song-lack", en: "to lack, to be short of", th: "缺乏" },
    ],
    more: [
      { id: "song-grass", en: "grass, a meadow", th: "草地" },
      { id: "song-rest", en: "to rest", th: "安歇" },
    ],
  },
];

// The Jyutping comes from app/jyutping.js (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
