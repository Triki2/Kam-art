"""Print-ready vector PDF of the KAM ART CLOTHING card (front), for the printer.

Takes carte-kamart-recto.svg (made by make_card_svg.py) and:
  - turns every <text> into vector outlines (no fonts embedded: "texte vectorise"),
  - drops the grain filter (it would be rasterised and is invisible in print),
  - prints it with headless Chrome to a 91 x 61 mm PDF (85 x 55 mm + 3 mm bleed),
  - sets TrimBox (85 x 55) and BleedBox (91 x 61).

Run from the project folder:  python carte-visite/make_card_pdf.py
Needs: pip install fonttools uharfbuzz pypdf   + Google Chrome
Fonts (OFL, from github.com/google/fonts) live in carte-visite/fonts/.
Output: carte-visite/carte-kamart-recto-imprimeur.pdf  (+ carte-kamart-recto-vectorise.svg)
"""
import html
import os
import re
import subprocess
import tempfile

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from pypdf import PdfReader, PdfWriter
from pypdf.generic import RectangleObject

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'carte-kamart-recto.svg')
OUT_SVG = os.path.join(HERE, 'carte-kamart-recto-vectorise.svg')
OUT_PDF = os.path.join(HERE, 'carte-kamart-recto-imprimeur.pdf')
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

_cache = {}


def load(family, weight, size):
    """Static instance of the variable font (Bodoni opsz follows font size, like the browser)."""
    if family == 'Bodoni Moda':
        path, loc = 'BodoniModa.ttf', {'wght': weight, 'opsz': max(6, min(96, size))}
    else:
        path, loc = 'Jost.ttf', {'wght': weight}
    key = (path, tuple(sorted(loc.items())))
    if key not in _cache:
        tt = instantiateVariableFont(TTFont(os.path.join(HERE, 'fonts', path)), loc)
        import io
        buf = io.BytesIO()
        tt.save(buf)
        data = buf.getvalue()
        _cache[key] = (TTFont(io.BytesIO(data)), hb.Font(hb.Face(data)))
    return _cache[key]


def runs(text):
    """Split out U+1D49 (superscript e, missing in Jost) as a small raised 'e'."""
    out, cur = [], ''
    for ch in text:
        if ch == '\u1d49':
            if cur:
                out.append((cur, False))
            out.append(('e', True))
            cur = ''
        else:
            cur += ch
    if cur:
        out.append((cur, False))
    return out


def outline(text, family, weight, size, ls, x, y, anchor):
    tt, hbfont = load(family, weight, size)
    upem = tt['head'].unitsPerEm
    gs = tt.getGlyphSet()
    order = tt.getGlyphOrder()
    pieces, pen_x = [], 0.0
    for chunk, sup in runs(text):
        sz = size * (0.62 if sup else 1)
        dy = -size * 0.36 if sup else 0
        buf = hb.Buffer()
        buf.add_str(chunk)
        buf.guess_segment_properties()
        hb.shape(hbfont, buf, {'kern': True, 'liga': False})
        k = sz / upem
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            pieces.append((order[info.codepoint], pen_x + pos.x_offset * k, dy - pos.y_offset * k, k))
            pen_x += pos.x_advance * k + ls
    width = pen_x  # browser includes trailing letter-spacing in the advance
    x0 = x - (width / 2 if anchor == 'middle' else width if anchor == 'end' else 0)
    sp = SVGPathPen(gs, ntos=lambda v: ('%.4f' % v).rstrip('0').rstrip('.'))
    for name, gx, gy, k in pieces:
        gs[name].draw(TransformPen(sp, (k, 0, 0, -k, x0 + gx, y + gy)))
    return sp.getCommands()


TEXT_RE = re.compile(r'<text\b([^>]*)>(.*?)</text>', re.S)


def attr(a, name, default=None):
    m = re.search(r'\b' + name + r'="([^"]*)"', a)
    return m.group(1) if m else default


def to_path(m):
    a, txt = m.group(1), html.unescape(m.group(2))
    fam = 'Bodoni Moda' if 'Bodoni' in attr(a, 'font-family', '') else 'Jost'
    d = outline(txt, fam, float(attr(a, 'font-weight', 400)), float(attr(a, 'font-size')),
                float(attr(a, 'letter-spacing', 0)), float(attr(a, 'x')), float(attr(a, 'y')),
                attr(a, 'text-anchor', 'start'))
    return f'<path fill="{attr(a, "fill")}" d="{d}"><title>{html.escape(txt)}</title></path>'


def main():
    svg = open(SRC, encoding='utf-8').read()
    svg = re.sub(r'<style>@import[^<]*</style>', '', svg)
    svg = re.sub(r'\s*<rect[^>]*filter="url\(#grain\)"/>', '', svg)
    svg = re.sub(r'\s*<filter id="grain".*?</filter>', '', svg, flags=re.S)
    svg = re.sub(r'\s*<g class="guides".*?</g>', '', svg, flags=re.S)
    svg = TEXT_RE.sub(to_path, svg)
    assert '<text' not in svg
    open(OUT_SVG, 'w', encoding='utf-8').write(svg)

    body = re.sub(r'<\?xml[^>]*\?>', '', svg)
    page = ('<!doctype html><meta charset="utf-8"><style>@page{size:91mm 61mm;margin:0}'
            'html,body{margin:0}svg{display:block;width:91mm;height:61mm}</style>' + body)
    with tempfile.TemporaryDirectory() as tmp:
        src, raw = os.path.join(tmp, 'card.html'), os.path.join(tmp, 'raw.pdf')
        open(src, 'w', encoding='utf-8').write(page)
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                        '--print-to-pdf=' + raw, 'file:///' + src.replace('\\', '/')],
                       check=True, capture_output=True)
        mm = 72 / 25.4
        w = PdfWriter()
        w.add_page(PdfReader(raw).pages[0])
        p = w.pages[0]
        W, H = 91 * mm, 61 * mm
        p.mediabox = p.cropbox = p.bleedbox = RectangleObject([0, 0, W, H])
        p.trimbox = RectangleObject([3 * mm, 3 * mm, W - 3 * mm, H - 3 * mm])
        w.add_metadata({'/Title': 'Carte de visite KAM ART CLOTHING - recto 85x55 mm + 3 mm fond perdu'})
        w.write(OUT_PDF)
    print('ok ->', OUT_PDF)


if __name__ == '__main__':
    main()
