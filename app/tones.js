// Tones and tricky sounds of Cantonese, for the Tones page (Letters › Tones), Listen › Hear the tone and
// Listen › Tricky sounds.
//
// Every syllable of Cantonese has one of six tones. The same syllable with another tone is another word:
// 詩 si1 a poem, 史 si2 history, 試 si3 to try, 時 si4 time, 市 si5 a market, 事 si6 a matter. Jyutping
// writes the tone as a number after the syllable.
//
//   check(word, jyutping)  what the tones of a word are: null unless every character has one syllable
//   LIST, LABEL, SHORT     the six tones and their names; CONTOUR the drawing of each one's pitch
//   CHART                  the tone chart: the same syllables in all six tones
//   CONTRASTS              sets of words that differ only in tone, for the chart page and the ear drill
//   CHANGES                more to know about tones: changed tones, clipped syllables, look-alike pairs
//   SOUNDS, KINDS          pairs of words one sound apart, for Listen › Tricky sounds
//
// Words: [characters, jyutping, meaning]. The Jyutping is written out here on purpose (not looked up), so
// the tone of every word on this page can be checked at a glance. Have a native speaker check them
// all (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const HAN = /[㐀-鿿]/g;

  const LIST = ['1', '2', '3', '4', '5', '6'];
  const LABEL = { 1: '1 · high', 2: '2 · high rising', 3: '3 · middle', 4: '4 · low falling', 5: '5 · low rising', 6: '6 · low' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th', 5: '5th', 6: '6th' };
  // Pitch from 5 (top, y=2) to 1 (bottom, y=14).
  const CONTOUR = { 1: 'M2 2.5 H22', 2: 'M2 10.5 L22 2.5', 3: 'M2 7 H22', 4: 'M2 11 L22 14.5', 5: 'M2 12 L22 7', 6: 'M2 11 H22' };
  const TONE_NAMES = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  // How each tone moves, on a scale of 1 (low) to 5 (high), the way Cantonese teachers describe it.
  const TONE_HOW = {
    1: 'high and level, held steady, like singing one high note (5-5)',
    2: 'rising, from low to the very top, like a surprised “what?” (2-5)',
    3: 'level, in the middle of your voice, flat and calm (3-3)',
    4: 'low and sinking to the bottom, like a tired sigh (2-1)',
    5: 'low, with a small rise that stops in the middle, like a doubtful “well…” (2-3)',
    6: 'level and low, a little under the middle, flat (2-2)',
  };
  const TONE_SHORT = { 1: 'high and level', 2: 'rising to the top', 3: 'level, in the middle', 4: 'low and falling', 5: 'low, rising a little', 6: 'level and low' };

  // The tones of a word, one syllable per character. `jyutping` is spaced by syllable, as everywhere in
  // the course (app/jyutping.js).
  function check(word, jyutping) {
    const chars = (word || '').match(HAN) || [];
    const syl = (jyutping || '').split(/\s+/).filter(s => /[a-z][1-6]/i.test(s));
    if (!chars.length || chars.length !== syl.length || chars.length > 4) return null;
    const syls = chars.map((ch, k) => ({ ch, ...LANG.syllable(syl[k]) }));
    const tones = syls.map(s => s.tone);
    return {
      syls, tones, tone: syls.length === 1 ? String(tones[0]) : null, pattern: tones.join('-'), said: tones,
      why: syls.length === 1 ? `${syls[0].text}: the number ${tones[0]} is the ${TONE_NAMES[tones[0]]} tone, ${TONE_SHORT[tones[0]]}` : 'Each syllable keeps its own tone.',
    };
  }

  const W = (th, rom, en) => [th, rom, en];

  // The chart: across, syllables; down, the tones. Each cell: words with that syllable and tone.
  const CHART = {
    heads: ['si', 'fan', 'ji', 'jau'],
    cols: LIST.map(k => ({ key: k, label: k, sub: LABEL[k].slice(4) })),
    rows: {
      si: { 1: [W('詩', 'si1', 'a poem')], 2: [W('史', 'si2', 'history')], 3: [W('試', 'si3', 'to try')], 4: [W('時', 'si4', 'time')], 5: [W('市', 'si5', 'a market; a city')], 6: [W('事', 'si6', 'a matter')] },
      fan: { 1: [W('分', 'fan1', 'a minute; to divide')], 2: [W('粉', 'fan2', 'powder; rice noodles')], 3: [W('瞓', 'fan3', 'to sleep')], 4: [W('墳', 'fan4', 'a grave')], 5: [W('奮', 'fan5', 'to exert oneself')], 6: [W('份', 'fan6', 'a portion, a share')] },
      ji: { 1: [W('醫', 'ji1', 'to cure; medicine')], 2: [W('椅', 'ji2', 'a chair')], 3: [W('意', 'ji3', 'meaning, idea')], 4: [W('兒', 'ji4', 'a child, a son')], 5: [W('耳', 'ji5', 'an ear')], 6: [W('二', 'ji6', 'two')] },
      jau: { 1: [W('憂', 'jau1', 'to worry')], 2: [W('柚', 'jau2', 'a pomelo')], 3: [W('幼', 'jau3', 'thin, fine; young')], 4: [W('油', 'jau4', 'oil')], 5: [W('有', 'jau5', 'to have')], 6: [W('又', 'jau6', 'again; also')] },
    },
  };

  // Words that differ only in tone. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'maai', title: 'maai5 or maai6', note: 'Buy rises a little, sell stays flat. The classic mix-up at the market.', words: [W('買', 'maai5', 'to buy'), W('賣', 'maai6', 'to sell')] },
    { key: 'hai', title: 'hai2 or hai6', note: 'To be somewhere rises, to be something is low and flat. You will use both all day.', words: [W('喺', 'hai2', 'to be at'), W('係', 'hai6', 'to be; yes')] },
    { key: 'sei', title: 'sei2 or sei3', note: 'Death rises, four is flat. Close enough to make 4 the unlucky number.', words: [W('死', 'sei2', 'to die'), W('四', 'sei3', 'four')] },
    { key: 'tong', title: 'tong1, tong3 or tong4', note: 'Soup is high, scalding hot is in the middle, sugar falls.', words: [W('湯', 'tong1', 'soup'), W('燙', 'tong3', 'to iron; scalding'), W('糖', 'tong4', 'sugar')] },
    { key: 'gau', title: 'gau2 or gau3 or gau6', note: 'Nine rises, enough is in the middle, old is low.', words: [W('九', 'gau2', 'nine'), W('夠', 'gau3', 'enough'), W('舊', 'gau6', 'old (things)')] },
    { key: 'jyu', title: 'jyu4 or jyu5 or jyu6', note: 'Three low ones: fish sinks, rain rises a little, to meet stays flat. The hardest three to tell apart.', words: [W('魚', 'jyu4', 'fish'), W('雨', 'jyu5', 'rain'), W('遇', 'jyu6', 'to meet by chance')] },
    { key: 'faa', title: 'faa1 or faa3', note: 'High for a flower, middle for change.', words: [W('花', 'faa1', 'a flower'), W('化', 'faa3', 'to change, to melt')] },
    { key: 'cin', title: 'cin1, cin2 or cin4', note: 'Thousand is high, shallow rises, in front falls.', words: [W('千', 'cin1', 'a thousand'), W('淺', 'cin2', 'shallow'), W('前', 'cin4', 'in front; before')] },
    { key: 'gei', title: 'gei1 or gei2 or gei3', note: 'A machine is high, how many rises, to post is in the middle.', words: [W('機', 'gei1', 'a machine'), W('幾', 'gei2', 'how many; quite'), W('寄', 'gei3', 'to post, to send')] },
    { key: 'sau', title: 'sau1, sau2 or sau3', note: 'To collect, a hand, thin.', words: [W('收', 'sau1', 'to collect, to receive'), W('手', 'sau2', 'a hand'), W('瘦', 'sau3', 'thin (people)')] },
    { key: 'soeng', title: 'soeng1, soeng2 or soeng6', note: 'A wound is high, to want rises, up is low.', words: [W('傷', 'soeng1', 'a wound'), W('想', 'soeng2', 'to want; to think'), W('上', 'soeng6', 'up, on')] },
    { key: 'toi', title: 'toi2 or toi4', note: 'A table rises, a stage falls.', words: [W('枱', 'toi2', 'a table'), W('台', 'toi4', 'a stage; a platform')] },
    { key: 'gwai', title: 'gwai1, gwai2 or gwai3', note: 'A turtle, a ghost, expensive.', words: [W('龜', 'gwai1', 'a turtle'), W('鬼', 'gwai2', 'a ghost'), W('貴', 'gwai3', 'expensive')] },
  ];

  // More about tones. Shown on the Tones page, one card each.
  const CHANGES = [
    { key: 'six', title: 'All six in one phone number', note: 'Learners in Hong Kong remember the tones with six numbers: three, nine, four, zero, five, two. One tone each, in order, from first to sixth. Say them every morning.',
      words: [W('三', 'saam1', 'three'), W('九', 'gau2', 'nine'), W('四', 'sei3', 'four'), W('零', 'ling4', 'zero'), W('五', 'ng5', 'five'), W('二', 'ji6', 'two')] },
    { key: 'flat', title: 'Three flat, two rising, one falling', note: 'The first, third and sixth tones are flat: high, middle and low, like three steps. The difference between the third and the sixth is small: listen to them side by side.',
      words: [W('分', 'fan1', 'a minute'), W('瞓', 'fan3', 'to sleep'), W('份', 'fan6', 'a portion')] },
    { key: 'clip', title: 'Clipped syllables', note: 'A syllable that ends in p, t or k is cut off short: the mouth closes and nothing comes out. These are always flat: high, middle or low.',
      words: [W('識', 'sik1', 'to know how'), W('錫', 'sek3', 'to kiss; tin'), W('食', 'sik6', 'to eat'), W('十', 'sap6', 'ten')] },
    { key: 'double', title: 'Family words: low, then high', note: 'When a family word is said twice, the first drops low and the second jumps up. The characters are the same; the tones are not.',
      words: [W('爸爸', 'baa4 baa1', 'dad'), W('媽媽', 'maa4 maa1', 'mum'), W('哥哥', 'go4 go1', 'older brother'), W('妹妹', 'mui4 mui2', 'younger sister')] },
    { key: 'changed', title: 'Changed tones', note: 'Some everyday words end on a second tone, though the character on its own has another. A year is nin4, but last year ends in nin2. Learn them word by word: here they are written the way they are said.',
      words: [W('年', 'nin4', 'a year'), W('舊年', 'gau6 nin2', 'last year'), W('話', 'waa6', 'to say'), W('電話', 'din6 waa2', 'a phone')] },
    { key: 'lazy', title: 'Lazy sounds', note: 'Many Hongkongers say an l where dictionaries write n, and drop the ng at the start of a word. So you may hear nei5, you, as lei5, and ngo5, I, as o5. Both are fine: be ready for both.',
      words: [W('你', 'nei5', 'you'), W('我', 'ngo5', 'I, me'), W('男', 'naam4', 'a man, male'), W('牛', 'ngau4', 'a cow')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'aam-am', kind: 'length', title: 'aam or am', words: [W('三', 'saam1', 'three'), W('心', 'sam1', 'heart')] },
    { key: 'aai-ai', kind: 'length', title: 'aai or ai', words: [W('街', 'gaai1', 'a street'), W('雞', 'gai1', 'a chicken')] },
    { key: 'maai-mai', kind: 'length', title: 'maai or mai', words: [W('買', 'maai5', 'to buy'), W('米', 'mai5', 'uncooked rice')] },
    { key: 'aau-au', kind: 'length', title: 'aau or au', words: [W('教', 'gaau3', 'to teach'), W('夠', 'gau3', 'enough')] },
    { key: 'ei-ai', kind: 'vowel', title: 'ei or ai', words: [W('四', 'sei3', 'four'), W('細', 'sai3', 'small')] },
    { key: 'o-ou', kind: 'vowel', title: 'o or ou', words: [W('多', 'do1', 'many'), W('刀', 'dou1', 'a knife')] },
    { key: 'yu-i', kind: 'vowel', title: 'yu or i', words: [W('書', 'syu1', 'a book'), W('詩', 'si1', 'a poem')] },
    { key: 'oeng-ong', kind: 'vowel', title: 'oeng or ong', words: [W('香', 'hoeng1', 'fragrant'), W('康', 'hong1', 'health')] },
    { key: 'aan-aang', kind: 'ending', title: 'aan or aang', words: [W('山', 'saan1', 'a mountain'), W('生', 'saang1', 'alive; raw')] },
    { key: 'aat-aak', kind: 'ending', title: 'aat or aak', words: [W('八', 'baat3', 'eight'), W('百', 'baak3', 'a hundred')] },
    { key: 'ap-at', kind: 'ending', title: 'ap or at', words: [W('濕', 'sap1', 'wet'), W('失', 'sat1', 'to lose')] },
    { key: 'z-c', kind: 'breath', title: 'z or c', words: [W('早', 'zou2', 'early'), W('草', 'cou2', 'grass')] },
    { key: 'b-p', kind: 'breath', title: 'b or p', words: [W('飽', 'baau2', 'full'), W('跑', 'paau2', 'to run')] },
    { key: 'd-t', kind: 'breath', title: 'd or t', words: [W('低', 'dai1', 'low'), W('梯', 'tai1', 'stairs, a ladder')] },
    { key: 'g-gw', kind: 'round', title: 'g or gw', words: [W('家', 'gaa1', 'home, family'), W('瓜', 'gwaa1', 'a melon')] },
  ];
  const KINDS = { length: 'Long aa or short a', vowel: 'Which vowel?', ending: 'How does it end?', breath: 'With a puff of air, or without', round: 'With round lips, or without' };

  const api = { check, LIST, LABEL, SHORT, CONTOUR, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, TONE_NAMES, TONE_HOW, TONE_SHORT, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
