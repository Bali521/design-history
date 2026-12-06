"""Validate editable delimited evidence and generate portable exports (Python 3.9+)."""
from pathlib import Path
from collections import Counter
from csv import DictWriter
from html import escape
import argparse, json, re

BASE = Path(__file__).resolve().parent
TYPES = "人物 机构 地点 作品 出版物 术语 方法 事件".split()
KINDS = "事实 目录线索 研究解释".split()
GROUPS = dict(fair="博览会", democracity="民主城市", futurama="Futurama", finnish="芬兰馆")
PREDICATES = "举办于 展出于 位于 包含 设计 记录 采用 委托 参与设计 呈现 指向 用于 材质为 收藏 捐赠 可比较".split()

def read(name, columns):
    result = []
    for n, line in enumerate((BASE / "data" / (name + ".psv")).read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        values = [v.strip() for v in line.split("|")]
        if len(values) != len(columns) or not all(values):
            raise ValueError(f"{name}:{n}: wrong field count or empty field")
        result.append(dict(zip(columns, values)))
    if not result:
        raise ValueError(f"{name}: no records")
    return result

def indexed(rows, field):
    d = {r[field]: r for r in rows}
    if len(d) != len(rows):
        raise ValueError(f"Duplicate {field}")
    return d

def load():
    sources = read("sources", "id kind title url locator limit".split())
    units = read("units", "id type title date group summary evidence".split())
    relations = read("relations", "subject predicate object kind evidence limit".split())
    us, ss = indexed(units, "id"), indexed(sources, "id")
    if not all(re.fullmatch(r"[a-z][a-z0-9-]+", x) for x in list(us) + list(ss)):
        raise ValueError("Invalid ID")
    if any(s["url"] != "—" and not re.fullmatch(r"https://[^\s<>]+", s["url"]) for s in sources):
        raise ValueError("Invalid source link")
    def parse(raw):
        result = []
        for ref in raw.split(";"):
            identifier, sep, loc = ref.partition("@")
            if not sep or identifier not in ss or not loc.strip():
                raise ValueError(f"Invalid evidence: {ref}")
            result.append(dict(source=identifier, locator=loc))
        return result
    for u in units:
        if u["type"] not in TYPES or u["group"] not in GROUPS:
            raise ValueError(f"Unknown type or group: {u['id']}")
        u["evidence"] = parse(u["evidence"])
    seen, linked = set(), set()
    for n, r in enumerate(relations, 1):
        t = r["subject"], r["predicate"], r["object"]
        if t in seen or t[0] == t[2] or t[0] not in us or t[2] not in us:
            raise ValueError(f"Duplicate, self-referencing, or dangling edge: {t}")
        if t[1] not in PREDICATES or r["kind"] not in KINDS or ((t[1] == "可比较") != (r["kind"] == "研究解释")):
            raise ValueError(f"Invalid edge class: {t}")
        seen.add(t); linked.update((t[0], t[2]))
        r["evidence"] = parse(r["evidence"])
        r["id"] = f"rel-{n:03}"
    stats = dict(sources=len(sources), units=len(units), relations=len(relations),
                 types=dict(Counter(u["type"] for u in units)), kinds=dict(Counter(r["kind"] for r in relations)),
                 unlinked=sorted(set(us) - linked),
                 used_sources=len({e["source"] for r in units+relations for e in r["evidence"]}),
                 evidence_refs=sum(len(r["evidence"]) for r in units+relations))
    return dict(groups=GROUPS, sources=sources, units=units, relations=relations, stats=stats)

def svg(name, title, subtitle, rows):
    # All drawings are analytical diagrams authored for this project; no historic plates.
    colors = ["#87dcc3", "#ffcca1", "#adcaff"]
    h = 209 + len(rows)*156
    art = [f'<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="{h}" viewBox="0 0 1440 {h}" role="img" aria-label="{escape(title)}">',
           '<rect width="100%" height="100%" fill="#122333"/>',
           '<g font-family="Noto Sans CJK SC, Microsoft YaHei, sans-serif">',
           f'<text x="66" y="78" fill="#fff" font-size="46" font-weight="bold">{escape(title)}</text>',
           f'<text x="67" y="130" fill="#cbd8e3" font-size="26">{escape(subtitle)}</text>']
    for i, (key, desc, src) in enumerate(rows):
        y=166+i*156; c=colors[i%3]
        art += [f'<rect x="68" y="{y}" width="1304" height="137" rx="14" fill="#203849"/>',
                f'<rect x="68" y="{y}" width="10" height="137" rx="5" fill="{c}"/>',
                f'<text x="107" y="{y+43}" fill="{c}" font-size="28" font-weight="bold">{escape(key)}</text>',
                f'<text x="107" y="{y+83}" fill="#fff" font-size="26">{escape(desc)}</text>',
                f'<text x="107" y="{y+115}" fill="#cbd8e3" font-size="20">{escape(src)}</text>']
    art += [f'<text x="70" y="{h-20}" fill="#a6b8c5" font-size="16">设计史专题知识库 / 原创分析图，非历史展品图像</text>', '</g></svg>']
    (BASE / "figures" / name).write_text("\n".join(art)+"\n", encoding="utf-8")

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args=parser.parse_args()
    db=load()
    print(json.dumps(db["stats"], ensure_ascii=False, indent=2))
    if args.check:
        return
    output=json.dumps(db, ensure_ascii=False, indent=2)
    (BASE/"data"/"knowledge.json").write_text(output+"\n", encoding="utf-8")
    (BASE/"data.js").write_text("const KNOWLEDGE = "+output+";\n", encoding="utf-8")
    for table in ("units","relations","sources"):
        rows=db[table]
        with (BASE/"data"/(table+".csv")).open("w", encoding="utf-8-sig", newline="") as f:
            w=DictWriter(f, fieldnames=list(rows[0])); w.writeheader()
            for r in rows:
                w.writerow({k: "; ".join(e["source"]+" @ "+e["locator"] for e in v) if isinstance(v,list) else v for k,v in r.items()})
    svg("01-comparison.svg", "同一场世博会，三种展示逻辑", "比较媒介与展示主体；不推断设计之间的直接影响。", [
        ("01 / DEMOCRACITY · 主办方主题展项", "虚构都会 → 以缩尺模型组织未来城市想象", "证据：纽约公共图书馆，世博会公司档案历史说明"),
        ("02 / FUTURAMA · 通用汽车企业展项", "分层道路、车辆、楼宇 → 通过交通网络组织未来模型", "证据：美国国会图书馆照片目录 2012645722；新学院项目档案目录"),
        ("03 / FINNISH PAVILION · 国家展馆", "起伏木墙与分组照片 → 把地理、劳动与产品组织成参观序列", "证据：国际展览局纽约段；《世界设计史》第2卷，图26.16")])
    svg("02-evidence.svg", "从史料到可复核关系", "每条关系都附定位；对象、设计职责与证据边界分别记录。", [
        ("项目分工", "奥里克 → 设计 → Futurama 微缩人像。不要扩大为整个展项。", "新学院 KA-0067：Box 1 Folder 41；Box 3 Folders 6–7，范围说明"),
        ("实物属性", "芬兰馆灯具 → 材质为 → 涂漆钢材。不要套用木展示墙的材质。", "MoMA 97.1943：作品题名、材质字段"),
        ("档案边界", "文字档案 → 记录 → Democracity。题名不支持推断观众体验。", "纽约公共图书馆：Democracity (1939)，目录题名")])
if __name__=="__main__":
    main()
