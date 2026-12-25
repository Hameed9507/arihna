# خط صغير لشعار «أرِحنا بها» وحده: حروف الشعار من Amiri Bold (رخصة OFL) والكسرة مرفوعة نحو الراء (طلب حميد 25 ديسمبر 2026)
# الاستعمال: python3 src/shiar/khatt.py <Amiri-Bold.ttf> <مجلد الخرج>   ← يكتب shiar.ttf (لصور المشاركة) وshiar.woff2 (للموقع)
import sys, os
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
UP = 110  # مقدار الرفع من 1000: تبقى المسافة بين الكسرة والراء نحو سمك الخط
src, out = sys.argv[1], sys.argv[2]
f = TTFont(src)
o = subset.Options(); o.layout_features = ['*']; o.name_IDs = [0, 1, 2, 4, 6, 13, 14]; o.hinting = False; o.notdef_outline = True
s = subset.Subsetter(o); s.populate(text='أرِحنا بها '); s.subset(f)
g = f.getBestCmap()[0x650]; gs = f.getGlyphSet(); p = TTGlyphPen(gs)
gs[g].draw(TransformPen(p, (1, 0, 0, 1, 0, UP))); f['glyf'][g] = p.glyph()
f['glyf'][g].recalcBounds(f['glyf']); f['hmtx'][g] = (f['hmtx'][g][0], f['glyf'][g].xMin)
for r in f['name'].names:
    if r.nameID in (1, 4): r.string = 'ArihnaShiar'
    if r.nameID == 6: r.string = 'ArihnaShiar-Bold'
f.save(os.path.join(out, 'shiar.ttf')); f.flavor = 'woff2'; f.save(os.path.join(out, 'shiar.woff2'))
print(os.path.getsize(os.path.join(out, 'shiar.woff2')))
