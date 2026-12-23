"""抽出 TSX 內含中文的片段（字串常值與 JSX 文字），供翻譯對照。"""
import re, sys, json
CJK = r'\u3000-\u303f\u4e00-\u9fff\uff00-\uffef'
STR = re.compile(r'"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`')
TXT = re.compile(r'[^<>{}"`\n]*[' + CJK + r'][^<>{}"`\n]*')
HAS = re.compile('[' + CJK + ']')

def segments(src):
    out = []  # (start, end, text)
    taken = []
    for m in STR.finditer(src):
        body = m.group(1) if m.group(1) is not None else m.group(2)
        if body and HAS.search(body):
            s = m.start() + 1
            out.append((s, s + len(body), body)); taken.append((m.start(), m.end()))
    def free(a, b):
        return all(b <= s or a >= e for s, e in taken)
    for m in TXT.finditer(src):
        if not free(m.start(), m.end()):
            continue
        raw = m.group(0)
        lead = len(raw) - len(raw.lstrip()); trail = len(raw) - len(raw.rstrip())
        a, b = m.start() + lead, m.end() - trail
        text = src[a:b]
        line_start = src.rfind('\n', 0, a) + 1
        prefix = src[line_start:a].strip()
        if prefix.startswith('//') or prefix.startswith('*') or prefix.startswith('/*') or text.lstrip().startswith(('//', '/*', '*')):
            continue
        out.append((a, b, text))
    out.sort()
    return out

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf-8').read()
    segs = segments(src)
    for i, (a, b, t) in enumerate(segs):
        print(f'{i}\t{t}')
