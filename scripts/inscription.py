"""可选。题字变更时，使用 fontTools、Brotli 从已有字库截取题字。"""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

assets = Path(__file__).resolve().parents[1] / "docs" / "assets"
font = TTFont(assets / "brush.woff2", recalcTimestamp=False)
sign = "观命笺算命松风道人请道长写笺抽一签选门类翻典籍单门推演十门会判"
titles = "竹径灯花南畴琢玉行舟初开静守待晴新境留白待时"
chars = set(map(ord, sign + titles))
assert chars <= font.getBestCmap().keys()
sub = subset.Subsetter()
sub.populate(unicodes=chars)
sub.subset(font)
out = assets / "inscription.woff2"
font.save(out)
assert set(TTFont(out).getBestCmap()) == chars
print(f"{len(chars)} glyphs, {out.stat().st_size} bytes")
