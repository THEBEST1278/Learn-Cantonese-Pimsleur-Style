// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Chinese characters are built from pieces. Many are little pictures (人 a person, 木 a tree, 日 the
// sun); most are a meaning piece plus a sound piece; and many words are two characters that each mean
// something (電話, a phone = electric + speech). Hong Kong has made characters of its own for spoken words,
// very often with 口, a mouth, on the left: say it, don't read it.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Chinese, jyutping, meaning of the piece on its own]
//          (jyutping: null, from app/jyutping.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The stories of the characters are the ones teachers tell; for some, scholars know an older, more
// complicated history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  '好': { en: 'good; very', parts: [['女', 'neoi5', 'a woman'], ['子', null, 'a child']], note: 'A woman with a child: good.' },
  '你好': { en: 'hello', parts: [['你', null, 'you'], ['好', null, 'good']], note: 'You good. On the street, 早晨 or a plain hello in English is more common.' },
  '早晨': { en: 'good morning', parts: [['早', null, 'early'], ['晨', null, 'morning, dawn']] },
  '多謝': { en: 'thank you (for a gift)', parts: [['多', null, 'many'], ['謝', null, 'thanks']], note: 'Many thanks.' },
  '唔該': { en: 'please; thank you (for a service)', parts: [['唔', null, 'not'], ['該', null, 'should']], note: 'Should not: you should not have to do this for me.' },
  '唔': { en: 'not', parts: [['口', null, 'a mouth: a spoken word'], ['吾', null, 'for the sound']], note: 'Many characters for spoken Cantonese have a mouth on the left: 唔, 啲, 嘅, 咗, 嘢, 哋, 咩, 呢.' },
  '唔緊要': { en: "it doesn't matter", parts: [['唔', null, 'not'], ['緊要', null, 'important']] },
  '對唔住': { en: 'sorry', parts: [['對', null, 'to face'], ['唔', null, 'not'], ['住', null, 'firmly, holding']], note: 'I cannot face you.' },
  '冇': { en: "to not have; there isn't", parts: [['有', null, 'to have']], note: '有, to have, with the two strokes inside taken out: nothing left in it. A Cantonese character through and through.' },
  '邊度': { en: 'where', parts: [['邊', null, 'which; a side'], ['度', null, 'a place']], note: '呢度, here, and 嗰度, there, are built the same way.' },
  '呢度': { en: 'here', parts: [['呢', 'ni1', 'this'], ['度', null, 'a place']] },
  '嗰度': { en: 'there', parts: [['嗰', null, 'that'], ['度', null, 'a place']] },
  '邊個': { en: 'who; which one', parts: [['邊', null, 'which'], ['個', null, 'one (counts people and things)']] },
  '點解': { en: 'why', parts: [['點', null, 'how'], ['解', null, 'to explain']], note: 'How do you explain it?' },
  '幾多': { en: 'how much, how many', parts: [['幾', null, 'how'], ['多', null, 'many']] },
  '幾時': { en: 'when', parts: [['幾', null, 'how, which'], ['時', null, 'time']] },
  '我哋': { en: 'we, us', parts: [['我', null, 'I'], ['哋', null, 'more than one person']], note: '你哋, you all; 佢哋, they.' },
  '屋企': { en: 'home', parts: [['屋', null, 'a house'], ['企', null, 'to stand']] },
  '電話': { en: 'a phone', parts: [['電', null, 'electric'], ['話', null, 'speech']], note: 'Electric speech.' },
  '電車': { en: 'a tram', parts: [['電', null, 'electric'], ['車', null, 'a vehicle']] },
  '手機': { en: 'a mobile phone', parts: [['手', null, 'a hand'], ['機', null, 'a machine']], note: 'A hand machine.' },
  '飛機': { en: 'a plane', parts: [['飛', null, 'to fly'], ['機', null, 'a machine']] },
  '機場': { en: 'an airport', parts: [['機', null, 'a machine (a plane)'], ['場', null, 'a field']] },
  '地鐵': { en: 'the underground', parts: [['地', null, 'ground, earth'], ['鐵', null, 'iron']], note: 'Iron under the ground.' },
  '火車': { en: 'a train', parts: [['火', null, 'fire'], ['車', null, 'a vehicle']], note: 'A fire cart, from the days of steam.' },
  '巴士': { en: 'a bus', parts: [['巴', null, 'baa, for the sound'], ['士', null, 'si, for the sound']], note: 'From English bus. 的士, a taxi; 士多, a store, and 多士, toast, came the same way.' },
  '的士': { en: 'a taxi', parts: [['的', null, 'dik, for the sound'], ['士', null, 'si, for the sound']], note: 'From English taxi.' },
  '香港': { en: 'Hong Kong', parts: [['香', null, 'fragrant'], ['港', null, 'a harbour']], note: 'Fragrant harbour, perhaps for the incense wood that was shipped from here.' },
  '九龍': { en: 'Kowloon', parts: [['九', null, 'nine'], ['龍', null, 'a dragon']], note: 'Eight hills are eight dragons; the ninth, they say, was the boy emperor who counted them.' },
  '廣東話': { en: 'Cantonese', parts: [['廣東', null, 'Guangdong, Canton'], ['話', null, 'speech']] },
  '英文': { en: 'English', parts: [['英', null, 'England (for the sound)'], ['文', null, 'a language, writing']], note: '中文, Chinese, is built the same way.' },
  '今日': { en: 'today', parts: [['今', null, 'now, this'], ['日', null, 'a day; the sun']] },
  '聽日': { en: 'tomorrow', parts: [['聽', null, 'to hear (here only for the sound)'], ['日', null, 'a day']] },
  '尋日': { en: 'yesterday', parts: [['尋', null, 'to look for (here only for the sound)'], ['日', null, 'a day']], note: 'You also hear and see 琴日, kam4 jat6.' },
  '飲茶': { en: 'to go for dim sum', parts: [['飲', null, 'to drink'], ['茶', null, 'tea']] },
  '點心': { en: 'dim sum', parts: [['點', null, 'a dot, a touch'], ['心', null, 'the heart']], note: 'A touch of the heart: a little something.' },
  '食飯': { en: 'to eat, to have a meal', parts: [['食', null, 'to eat'], ['飯', null, 'cooked rice']] },
  '好食': { en: 'tasty', parts: [['好', null, 'good'], ['食', null, 'to eat']], note: 'Good to eat. 好飲, good to drink; 好睇, good to look at; 好聽, good to hear.' },
  '冷氣': { en: 'air conditioning', parts: [['冷', null, 'cold'], ['氣', null, 'air']] },
  '天氣': { en: 'the weather', parts: [['天', null, 'the sky'], ['氣', null, 'air']] },
  '開心': { en: 'happy', parts: [['開', null, 'to open'], ['心', null, 'the heart']], note: 'An open heart.' },
  '小心': { en: 'careful', parts: [['小', null, 'small'], ['心', null, 'the heart']] },
  '加油': { en: 'keep going!', parts: [['加', null, 'to add'], ['油', null, 'oil, petrol']], note: 'Add oil!' },
  '醫生': { en: 'a doctor', parts: [['醫', null, 'to cure'], ['生', 'sang1', 'life; a person who does something']] },
  '醫院': { en: 'a hospital', parts: [['醫', null, 'to cure'], ['院', null, 'a big building']] },
  '學生': { en: 'a student', parts: [['學', null, 'to learn'], ['生', null, 'a person who does something']] },
  '老師': { en: 'a teacher', parts: [['老', null, 'old, respected'], ['師', null, 'a master']] },
  '老細': { en: 'the boss', parts: [['老', null, 'old'], ['細', null, 'small']], note: 'Old and small, nobody is quite sure why.' },
  '返工': { en: 'to go to work', parts: [['返', null, 'to go back'], ['工', null, 'work']], note: '收工, to finish work: put the work away.' },
  '收工': { en: 'to finish work', parts: [['收', null, 'to put away'], ['工', null, 'work']] },
  '出糧': { en: 'to be paid', parts: [['出', null, 'to give out'], ['糧', null, 'grain']], note: 'Soldiers used to be paid in grain.' },
  '行山': { en: 'to go hiking', parts: [['行', null, 'to walk'], ['山', null, 'a mountain']] },
  '行街': { en: 'to go out shopping', parts: [['行', null, 'to walk'], ['街', null, 'a street']] },
  '靚仔': { en: 'handsome', parts: [['靚', null, 'pretty'], ['仔', null, 'a boy, a son']] },
  '靚女': { en: 'a pretty girl', parts: [['靚', null, 'pretty'], ['女', 'neoi2', 'a girl, a daughter']] },
  '埋單': { en: 'the bill, please', parts: [['埋', null, 'to bring together'], ['單', null, 'a bill']] },
  '走冰': { en: 'no ice', parts: [['走', null, 'to go away'], ['冰', null, 'ice']] },
  '奶茶': { en: 'milk tea', parts: [['奶', null, 'milk'], ['茶', null, 'tea']] },
  '眼瞓': { en: 'sleepy', parts: [['眼', null, 'an eye'], ['瞓', null, 'to sleep']] },
  '白車': { en: 'an ambulance', parts: [['白', null, 'white'], ['車', null, 'a vehicle']] },
  '聖經': { en: 'the Bible', parts: [['聖', null, 'holy'], ['經', null, 'a classic book']] },
  '平安': { en: 'peace', parts: [['平', 'ping4', 'level, even'], ['安', null, 'safe: a woman under a roof']] },
  '星期': { en: 'a week', parts: [['星', null, 'a star'], ['期', null, 'a period of time']], note: 'Seven days for seven stars: the sun, the moon and five planets.' },
};

// Families of words that share a character (Words › Families).
window.ROOTS = [
  { root: '人', en: 'a person', note: 'A place + 人: someone from there.', words: [['香港人', null, 'a Hongkonger'], ['美國人', null, 'an American'], ['英國人', null, 'a British person'], ['屋企人', null, 'family: the people at home']] },
  { root: '車', en: 'a vehicle', words: [['電車', null, 'a tram'], ['火車', null, 'a train'], ['白車', null, 'an ambulance'], ['落車', null, 'to get off'], ['轉車', null, 'to change trains']] },
  { root: '電', en: 'electric', words: [['電話', null, 'a phone'], ['電車', null, 'a tram'], ['電視', null, 'a television'], ['電郵', null, 'an email'], ['冇電', null, 'out of battery']] },
  { root: '機', en: 'a machine', words: [['手機', null, 'a mobile phone'], ['飛機', null, 'a plane'], ['機場', null, 'an airport']] },
  { root: '好', en: 'good; very; good to…', note: 'In front of a word 好 is very: 好熱, very hot. In front of a verb it can be good to: 好食, tasty.', words: [['好食', null, 'tasty'], ['好飲', null, 'nice to drink'], ['好睇', null, 'good to watch; pretty'], ['好笑', null, 'funny']] },
  { root: '唔', en: 'not', note: 'It sits right in front of the word it turns around.', words: [['唔係', null, "no, it isn't"], ['唔好', null, "don't"], ['唔使', null, 'no need'], ['唔該', null, 'please; thank you'], ['唔得', null, "no, it won't do"]] },
  { root: '度', en: 'a place', words: [['呢度', null, 'here'], ['嗰度', null, 'there'], ['邊度', null, 'where']] },
  { root: '茶', en: 'tea', words: [['飲茶', null, 'to go for dim sum'], ['奶茶', null, 'milk tea'], ['檸茶', null, 'lemon tea']] },
  { root: '老', en: 'old; familiar', note: '老 in front of a word is often a mark of closeness or respect, not of age.', words: [['老公', null, 'husband'], ['老婆', null, 'wife'], ['老師', null, 'a teacher'], ['老細', null, 'the boss']] },
  { root: '仔', en: 'a boy; small, dear', words: [['靚仔', null, 'handsome'], ['後生仔', null, 'a young man'], ['公仔', null, 'a doll, a toy']] },
  { root: '星期', en: 'the days of the week', note: 'Numbered from Monday. Only Sunday has a name: 星期日, the sun day.', words: [['星期一', null, 'Monday: day one'], ['星期二', null, 'Tuesday: day two'], ['星期三', null, 'Wednesday: day three'], ['星期六', null, 'Saturday: day six'], ['星期日', null, 'Sunday']] },
  { root: '士', en: 'words from English', note: 'Hong Kong borrowed many words by their sound, and 士 stands for the s at the end.', words: [['巴士', null, 'bus'], ['的士', null, 'taxi'], ['多士', null, 'toast'], ['芝士', null, 'cheese']] },
];

// The Jyutping comes from app/jyutping.js (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
