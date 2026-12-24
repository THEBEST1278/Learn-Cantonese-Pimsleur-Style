"""Cut Cantonese text into words: the fewest words of app/lexicon.js that make it up.

Cantonese is written without spaces, and the computer voices cut it in odd places (緊廣 | 東話), so the
course uses its own list of words, app/lexicon.js. A character that is not in the list is a word of its
own (tools/check_course.js reports it). CUT says where that rule needs help.
"""
import functools
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
RUN = re.compile(r'[㐀-鿿]+|[A-Za-z]+')
# A stretch of text and its words, where the fewest words would be the wrong ones.
CUT = {
    '你好叻': ('你', '好', '叻'), '冇電話': ('冇', '電話'), '唔得閒': ('唔', '得閒'),
    '再見到': ('再', '見到'), '好唔好': ('好', '唔', '好'),
}


@functools.lru_cache(None)
def words_list():
    js = "global.window={};require('./app/lexicon.js');process.stdout.write(JSON.stringify(Object.keys(window.LEXICON)))"
    return frozenset(json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT, encoding='utf-8')))


@functools.lru_cache(None)
def cut_run(run):
    for k, v in CUT.items():
        if k in run:
            a, b = run.split(k, 1)
            return (cut_run(a) if a else ()) + v + (cut_run(b) if b else ())
    known, best = words_list(), [(0, ())]
    for end in range(1, len(run) + 1):
        options = []
        for start in range(max(0, end - 6), end):
            w = run[start:end]
            if w in known or end - start == 1:
                cost, ws = best[start]
                options.append((cost + (1 if w in known else 5), ws + (w,)))
        best.append(min(options, key=lambda o: (o[0], [-len(w) for w in o[1]])))
    return best[-1][1]


def words(text):
    """[(start, end, word)] for every word of the text."""
    out = []
    for m in RUN.finditer(text):
        at = m.start()
        for w in (cut_run(m[0]) if '㐀' <= m[0][0] <= '鿿' else (m[0],)):
            out.append((at, at + len(w), w))
            at += len(w)
    return out


if __name__ == '__main__':  # every sentence, cut; and the words the list lacks
    texts = json.loads(subprocess.check_output(['node', str(ROOT / 'tools' / 'list-texts.js')], encoding='utf-8'))
    missing = {}
    for t in texts:
        ws = [w for _, _, w in words(t)]
        if len(ws) > 1:
            print(' '.join(ws), end=' | ')
        for w in ws:
            if w not in words_list():
                missing.setdefault(w, t)
    print('\nNOT IN THE LIST:', missing)
