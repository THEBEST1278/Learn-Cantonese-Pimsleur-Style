// Jyutping and the tones, for the Letters tab. Chinese characters do not show how they sound. Jyutping, the
// spelling of Cantonese made by the Linguistic Society of Hong Kong, does: learn its sounds and you can
// say any word in a dictionary, and type Cantonese on a phone.
//
// A syllable is: a first sound (the initial: b, gw, z …, or none), an ending (the final: aa, oeng, ik …)
// and a tone, written as a number from 1 to 6.
//
// Each item is one tone, initial or final, and the sound it makes.
//   th      – the Jyutping, shown big on screen
//   name    – a key word with that sound, in characters, said by the voice
//   rom     – the key word's Jyutping (from app/jyutping.js)
//   kind    – 'tone', 'initial', 'final' or 'special'
//   tone    – for a tone card: 1–6
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other spellings that count as the same (the part that lights up in words)
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + kind[0] + ':' + th, th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });
  const T = (tone, name, sound, say, example, more = {}) => S('tone', String(tone), name, sound, say, example, { tone, ...more });
  const I = (...a) => S('initial', ...a);
  const F = (...a) => S('final', ...a);

  window.LETTERS = {
    groups: [
      {
        key: 'tones', title: 'Jyutping 1 · The six tones',
        items: [
          T(1, '詩', 'high', 'the first tone is high and level. Hold one high note, higher than you would think', ex('三', 'three')),
          T(2, '史', 'high rising', 'the second tone climbs from low to the very top, like asking what? in surprise', ex('九', 'nine')),
          T(3, '試', 'middle', 'the third tone is level, in the middle of your voice. Flat and calm', ex('四', 'four')),
          T(4, '時', 'low falling', 'the fourth tone sinks to the bottom of your voice, like a tired sigh', ex('零', 'zero')),
          T(5, '市', 'low rising', 'the fifth tone starts low and rises only a little, to the middle. It never gets to the top', ex('五', 'five')),
          T(6, '事', 'low', 'the sixth tone is level and low, a step under the middle one', ex('二', 'two'),
            { note: 'the tone is part of the word, as much as its sounds. Say buy with the sixth tone and you have said sell. Say every syllable with its tone from the start' }),
        ],
      },
      {
        key: 'open', title: 'Jyutping 2 · Simple endings',
        items: [
          F('aa', '花', 'ah', 'double a is a long ah, as in father, with the mouth wide open', ex('茶', 'tea')),
          F('e', '車', 'eh', 'e is eh, as in bed, held long', ex('嘢', 'a thing')),
          F('i', '詩', 'ee', 'i is ee, as in see', ex('二', 'two')),
          F('o', '多', 'aw', 'o is aw, as in more, with round lips and no r', ex('我', 'I, me')),
          F('u', '褲', 'oo', 'u is oo, as in food', ex('夫', 'a husband (in old words)')),
          F('yu', '書', 'ü', 'y u is one sound: say ee, and push your lips into an oo without moving your tongue, like French u', ex('魚', 'fish')),
          F('oe', '靴', 'ur, round', 'o e is like the ur of fur, with round lips and no r', ex('鋸', 'a saw')),
          F('m', '唔', 'mm', 'm on its own is a whole word: not. Close your lips and hum', ex('唔該', 'please; thank you')),
          F('ng', '五', 'ng', 'n g on its own is a whole syllable too: the end of sing, hummed with the mouth open', ex('五', 'five')),
        ],
      },
      {
        key: 'lips', title: 'Jyutping 3 · b p m f, d t n l',
        items: [
          I('b', '爸', 'p', 'b is not a real b. It is a p with no puff of air, like the p in spin', ex('八', 'eight')),
          I('p', '朋友', 'p + air', 'p is a p with a strong puff of air. Hold a hand in front of your mouth: you should feel it', ex('平', 'cheap')),
          I('m', '買', 'm', 'm is m, as in English', ex('門', 'a door')),
          I('f', '飯', 'f', 'f is f, as in English', ex('火車', 'a train')),
          I('d', '大', 't', 'd is a t with no puff of air, like the t in stop', ex('點', "o'clock; how")),
          I('t', '天', 't + air', 't is a t with a strong puff of air', ex('太', 'too')),
          I('n', '你', 'n', 'n is n. Many people in Hong Kong say l in its place, so the word for you can sound like lay', ex('奶茶', 'milk tea')),
          I('l', '老', 'l', 'l is l, as in English', ex('六', 'six')),
        ],
      },
      {
        key: 'back', title: 'Jyutping 4 · g k ng h, gw kw w',
        items: [
          I('g', '雞', 'k', 'g is a k with no puff of air, like the k in skip', ex('九', 'nine')),
          I('k', '佢', 'k + air', 'k is a k with a strong puff of air', ex('橋', 'a bridge')),
          I('ng', '我', 'ng', 'n g starts a word here. Say singer, hold the n g, and go on from there. Many people leave it out, so the word for I is often just aw', ex('牛', 'a cow')),
          I('h', '好', 'h', 'h is h, as in English', ex('去', 'to go')),
          I('gw', '貴', 'kw', 'g w is a g with round lips, like the qu in squash', ex('廣東話', 'Cantonese')),
          I('kw', '裙', 'kw + air', 'k w is the same with a puff of air, like the qu in queen', ex('昆蟲', 'an insect')),
          I('w', '話', 'w', 'w is w, as in English', ex('雲吞', 'wontons')),
        ],
      },
      {
        key: 'teeth', title: 'Jyutping 5 · z c s j',
        items: [
          I('z', '早', 'dz', 'z is like the ds in beds, or a soft j. No buzz, and no puff of air', ex('字', 'a character')),
          I('c', '茶', 'ts', 'c is never k! It is like the ts in cats, with a puff of air', ex('七', 'seven')),
          I('s', '三', 's', 's is s, as in English. Before y u it sounds nearly like sh', ex('水', 'water')),
          I('j', '有', 'y', 'j is y, as in yes. Never like the j in jam', ex('一', 'one')),
        ],
      },
      {
        key: 'glide', title: 'Jyutping 6 · Long aa or short a',
        items: [
          F('aai', '街', 'long eye', 'double a i is a long eye, as in why', ex('買', 'to buy')),
          F('ai', '雞', 'short eye', 'with one a it is short and closed, close to the ay of say', ex('細', 'small')),
          F('aau', '飽', 'long ow', 'double a u is a long ow, as in cow', ex('教', 'to teach')),
          F('au', '狗', 'short ow', 'with one a it is short, close to the o of go', ex('九', 'nine')),
          F('ei', '你', 'ay', 'e i is ay, as in say', ex('四', 'four')),
          F('ou', '好', 'oh', 'o u is oh, as in go', ex('高', 'tall')),
          F('oi', '開', 'oy', 'o i is oy, as in boy', ex('愛', 'love')),
          F('ui', '杯', 'oo-ee', 'u i is oo-ee, said as one', ex('妹妹', 'younger sister')),
          F('iu', '小', 'ee-oo', 'i u is ee-oo, said as one, like few', ex('叫', 'to be called')),
          F('eoi', '水', 'uh-ü', 'e o i starts like the u of hurt with round lips, and ends near ü', ex('去', 'to go')),
        ],
      },
      {
        key: 'nasal', title: 'Jyutping 7 · Endings in m, n, ng',
        items: [
          F('aam', '三', 'long ahm', 'double a m is a long ahm. Close your lips at the end', ex('啱', 'right, correct')),
          F('am', '心', 'short um', 'with one a it is short, like the um of sum', ex('飲', 'to drink')),
          F('aan', '山', 'long ahn', 'double a n is a long ahn', ex('慢', 'slow')),
          F('an', '人', 'short un', 'with one a it is short, like the un of sun', ex('新', 'new')),
          F('aang', '橙', 'long ahng', 'double a n g is a long ahng', ex('生', 'alive; raw')),
          F('ang', '等', 'short ung', 'with one a it is short, like the ung of lung', ex('燈', 'a light, a lamp')),
          F('eng', '靚', 'eng', 'e n g is like the eng of length, held longer', ex('聽', 'to listen')),
          F('ing', '冰', 'ing', 'i n g is ing, as in sing, nearly eng', ex('明', 'bright')),
          F('im', '點', 'eem', 'i m is eem, as in seem', ex('甜', 'sweet')),
          F('in', '錢', 'een', 'i n is een, as in seen', ex('面', 'a face')),
          F('on', '乾', 'awn', 'o n is awn, as in lawn', ex('漢字', 'Chinese characters')),
          F('ong', '湯', 'awng', 'o n g is awng, as in long', ex('講', 'to speak')),
          F('oeng', '香', 'urng, round', 'o e n g is ur with round lips, then n g. It is the first sound of Hong Kong in Cantonese', ex('想', 'to want; to think')),
          F('eon', '春', 'un, round', 'e o n is like the un of under, with round lips', ex('信', 'to believe; a letter')),
          F('un', '半', 'oon', 'u n is oon, as in moon', ex('門', 'a door')),
          F('ung', '中', 'oong', 'u n g is the oo of book, with n g', ex('紅', 'red')),
          F('yun', '遠', 'ün', 'y u n is ü with an n', ex('船', 'a boat')),
        ],
      },
      {
        key: 'stop', title: 'Jyutping 8 · Endings cut off: p, t, k',
        items: [
          F('aap', '鴨', 'ahp!', 'a syllable in p, t or k is cut off. Get your mouth ready to say the p, and stop there. Nothing comes out', ex('蠟', 'wax')),
          F('ap', '十', 'up!', 'one a and p is a short up, lips closed, no puff', ex('濕', 'wet')),
          F('aat', '八', 'aht!', 'double a t is a long aht. The tongue goes up for the t and stays there', ex('辣', 'spicy')),
          F('at', '七', 'ut!', 'one a and t is a short ut, cut off', ex('日', 'a day; the sun')),
          F('aak', '百', 'ahk!', 'double a k is a long ahk, closed at the back of the mouth', ex('白', 'white')),
          F('ak', '黑', 'uk!', 'one a and k is a short uk, cut off', ex('得', 'OK, can do')),
          F('ek', '石', 'ek!', 'e k is ek, cut off', ex('踢', 'to kick')),
          F('ik', '食', 'ick!', 'i k is ick, nearly eck, cut off', ex('識', 'to know how')),
          F('it', '熱', 'eet!', 'i t is eet, as in seat, cut off', ex('鐵', 'iron')),
          F('ip', '葉', 'eep!', 'i p is eep, lips closed at the end', ex('業', 'a trade, a business')),
          F('ok', '學', 'awk!', 'o k is awk, as in hawk, cut off', ex('國', 'a country')),
          F('uk', '六', 'ook!', 'u k is ook, as in book, cut off', ex('屋', 'a house')),
          F('oek', '藥', 'urk, round', 'o e k is ur with round lips, cut off at the back', ex('腳', 'a foot')),
          F('yut', '月', 'üt!', 'y u t is ü, cut off with a t', ex('雪', 'snow')),
          F('eot', '出', 'ut, round', 'e o t is a short ut with round lips', ex('恤', 'a shirt (as in T-shirt)')),
        ],
      },
    ],
  };

  // The Jyutping of the key words comes from app/jyutping.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
