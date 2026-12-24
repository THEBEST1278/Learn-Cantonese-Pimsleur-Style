// The language this app teaches. Everything the engine (app.js) needs to know about Cantonese is here.
(function () {
  // Jyutping for every text the app speaks, made by tools/make_jyutping.py (app/jyutping.js), one syllable
  // per character, with the tone as a number (1–6). An English word inside a sentence (WhatsApp, OT) stands
  // for itself.
  const JYUTPING = () => {
    if (typeof window !== 'undefined' && window.JYUTPING) return window.JYUTPING;
    try { return require('./jyutping.js'); } catch (e) { return {}; }
  };
  const HAN = /[㐀-鿿]/;
  const api = {
    code: 'yue',
    // Cantonese as spoken in Hong Kong, written the way it is said, in traditional characters: the browser
    // voice (only if a recording is missing) and speech recognition for "check my speaking".
    bcp47: 'zh-HK',
    name: 'Cantonese',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices WanLung and HiuGaai, until native
    // recordings replace them).
    speakers: { male: 'Ka Ming', female: 'Wing Yan' },
    testPhrase: '你好！',
    // Anything that is not part of a word: Chinese characters are, and the letters of an English word.
    notLetters: /[^㐀-鿿A-Za-z]/g,
    wordRe: /[㐀-鿿A-Za-z]/,
    // One word of one or two characters, with nothing around it (for the tone questions).
    isWord: s => /^[㐀-鿿]{1,2}$/.test(s),
    // The pronunciation guide has one Jyutping syllable per character, with spaces between them.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without punctuation. Phones write some words another way:
    // 嘅 / 既, 啲 / 的, 嚟 / 黎, 喇 / 啦, 㗎 / 架 are the same sound.
    speechNorm: s => s.replace(/既/g, '嘅').replace(/[黎來]/g, '嚟').replace(/[啦啊]/g, c => (c === '啦' ? '喇' : '呀')).replace(/架/g, '㗎').toLowerCase().replace(/[\s.,!?…'"，。！？、：；“”‘’《》（）·-]/g, ''),
    syncUrl: 'https://learn-cantonese-sync.businessempire767.workers.dev',

    // The Jyutping of a syllable: its first sound (b, gw, ng, …; none for a syllable that starts with a
    // vowel), its ending (aa, oeng, ak …; m and ng can be a whole syllable) and its tone, the number 1–6.
    syllable(s) {
      const m = String(s).toLowerCase().match(/([a-z]+)([1-6])/);
      if (!m) return { text: s, plain: String(s).toLowerCase().replace(/[^a-z]/g, ''), initial: '', final: '', tone: 0 };
      const p = m[1].match(/^(ng(?=.)|gw|kw|[bpmfdtnlgkhwzcsj](?=.))?(.+)$/);
      return { text: m[0], plain: m[1], initial: m[1] === 'ng' ? '' : p[1] || '', final: m[1] === 'ng' ? 'ng' : p[2], tone: +m[2] };
    },

    // Letters › Sounds: which characters of `text` have the sound of the card `it` (one true / false per
    // character): the 廣 in 廣東話 for gw, every first-tone character for the first tone.
    part(it, text) {
      const chars = [...text], on = chars.map(() => false);
      const syl = api.romanize(text).split(/\s+/).filter(x => /[1-6]/.test(x));
      let k = 0;
      chars.forEach((ch, i) => {
        if (!HAN.test(ch)) return;
        const s = syl[k++];
        if (!s) return;
        const p = api.syllable(s);
        if (it.kind === 'tone') on[i] = p.tone === it.tone;
        else if (it.kind === 'initial') on[i] = [it.th, ...(it.also || [])].includes(p.initial);
        else on[i] = [it.th, ...(it.also || [])].includes(p.final);
      });
      return on;
    },

    // The Letters tab: Jyutping, the spelling of the sounds, and the six tones.
    letters: {
      tab: 'Jyutping',
      kinds: { tone: 'tone', initial: 'first sound', final: 'ending', special: 'sound' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which Jyutping spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the six tones, then the first sounds and the endings of Jyutping, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on tones and Jyutping.',
    },

    // The pronunciation guide: Jyutping, one syllable per character, from app/jyutping.js.
    // A text that is not there (a typo, or the course changed without running the tool) gets none.
    romanize(text) {
      // A text with a gender mark ({大衛|安娜}): the Jyutping of both forms, with the mark where they differ.
      if (/\{/.test(text)) {
        const a = api.romanize(api.fillForms(text, false, false)).split(' '), b = api.romanize(api.fillForms(text, true, true)).split(' ');
        let p = 0, q = 0;
        while (p < a.length && p < b.length && a[p] === b[p]) p++;
        while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
        const mid = `{${a.slice(p, a.length - q).join(' ')}|${b.slice(p, b.length - q).join(' ')}}`;
        return [...a.slice(0, p), mid, ...a.slice(a.length - q)].join(' ');
      }
      const p = JYUTPING()[text];
      if (p != null) return p;
      if (typeof console !== 'undefined' && HAN.test(text) && typeof window !== 'undefined' && window.document && window.JYUTPING) console.warn('no jyutping for', text);
      return '';
    },

    // Cantonese has no masculine and feminine, and he and she are one word (佢 keoi5). Nothing here changes
    // with who speaks or who listens. The marks still work if a phrase ever needs them:
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
