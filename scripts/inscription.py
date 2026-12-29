"""可选。题字变更时，使用 fontTools、Brotli 从已有字库截取题字。"""
from pathlib import Path
from subprocess import check_output
import json
from fontTools import subset
from fontTools.ttLib import TTFont

assets = Path(__file__).resolve().parents[1] / "docs" / "assets"
sign = "观命笺算命松风道人请道长写笺抽一签选门类翻典籍单门推演十门会判"
titles = json.loads(check_output(["node", "-p", "JSON.stringify(require('./docs/quatrains').names)"], cwd=assets.parents[1]))
for kind,words in [("inscription",sign)]+[(f"title{i}",t) for i,t in enumerate(titles)]:
    font = TTFont(assets / "brush.woff2", recalcTimestamp=False)
    chars = set(map(ord, words))
    assert chars <= font.getBestCmap().keys(), "".join(map(chr,chars-font.getBestCmap().keys()))
    sub = subset.Subsetter()
    sub.populate(unicodes=chars)
    sub.subset(font)
    out = assets / (kind+".woff2")
    font.save(out)
    assert set(TTFont(out).getBestCmap()) == chars
    print(f"{kind} {len(chars)} glyphs, {out.stat().st_size} bytes")
