#!/usr/bin/env python3
"""
由中文頁產生英文頁（/en/...）。

WHY
  英文頁與中文頁共用同一份版面：這支程式複製中文頁的 TSX，
  只把中文片段換成對照表裡的英文，並改寫站內連結與 metadata。
  版面改動只需要改中文頁，再重跑一次即可同步到英文頁。

用法（在 repo 根目錄）：
  python3 scripts/i18n/build_en.py            # 產生全部
  python3 scripts/i18n/extract.py <中文頁>     # 列出中文片段與編號，寫新的對照表時用

對照表：scripts/i18n/<name>_en.py 的 T，順序與 extract.py 輸出的編號一一對應。
中文頁新增或刪除文字後，片段數會對不上，這支程式會中止並指出差異，
需要先更新對照表。英文頁是產出物，不要直接手改。
"""
import importlib.util, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
from extract import segments  # noqa: E402

# (對照表, 中文頁, 英文頁, 中文路徑)
PAGES = [
    ("home_en", "src/app/page.tsx", "src/app/en/page.tsx", "/"),
    ("pricing_en", "src/app/pricing/page.tsx", "src/app/en/pricing/page.tsx", "/pricing"),
    ("about_en", "src/app/about/page.tsx", "src/app/en/about/page.tsx", "/about"),
]

# 已有英文版的站內路徑（與 src/lib/i18n.ts 的 EN_ROUTES 一致）
EN_ROUTES = ["/pricing", "/about", "/login", "/signup", "/member"]

BANNER = (
    "// 此檔由 scripts/i18n/build_en.py 產生，請勿直接修改。\n"
    "// 版面改中文頁、文字改 scripts/i18n/{name}.py，再重跑 build_en.py。\n"
)


def load(name):
    spec = importlib.util.spec_from_file_location(name, HERE / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.T


def build(name, src_rel, out_rel, zh_path):
    src = (ROOT / src_rel).read_text(encoding="utf-8")
    segs = segments(src)
    table = load(name)
    if len(segs) != len(table):
        sys.exit(
            f"[{name}] 中文頁有 {len(segs)} 個片段，對照表有 {len(table)} 筆。"
            f"請執行 python3 scripts/i18n/extract.py {src_rel} 後更新對照表。"
        )
    out, pos = [], 0
    for (a, b, _), en in zip(segs, table):
        out.append(src[pos:a])
        out.append(en)
        pos = b
    out.append(src[pos:])
    text = "".join(out)

    # 站內連結改到英文版（僅限已有英文版的頁面）
    text = re.sub(r'(href|ctaHref)(=|: )"/"', r'\1\2"/en"', text)
    for r in EN_ROUTES:
        text = re.sub(r'(href|ctaHref)(=|: )"%s"' % re.escape(r), r'\1\2"/en%s"' % r, text)

    en_path = "/en" if zh_path == "/" else f"/en{zh_path}"
    alt = (
        "export const metadata: Metadata = {\n"
        f'  alternates: {{ canonical: "{en_path}", languages: {{ "zh-Hant": "{zh_path}", en: "{en_path}" }} }},\n'
        '  openGraph: { locale: "en_US" },'
    )
    if "export const metadata: Metadata = {" not in text:
        sys.exit(f"[{name}] 找不到 metadata，無法加入語系對應。")
    # 中文頁自己的語系對應（只有 languages）換成英文頁的版本
    text = re.sub(r'\n  alternates: \{ languages: [^\n]*\},', "", text, count=1)
    text = text.replace("export const metadata: Metadata = {", alt, 1)

    left = re.findall(r"[\u4e00-\u9fff]+", re.sub(r"//.*|/\*.*?\*/", "", text, flags=re.S))
    # 法人名稱等刻意保留的中文
    left = [w for w in left if w not in ("全識股份有限公司",)]
    if left:
        print(f"[{name}] 提醒：英文頁仍有中文片段：{sorted(set(left))[:12]}")

    out_path = ROOT / out_rel
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(BANNER.format(name=name) + text, encoding="utf-8")
    print(f"[{name}] {out_rel}  ({len(segs)} 個片段)")


if __name__ == "__main__":
    for p in PAGES:
        build(*p)
