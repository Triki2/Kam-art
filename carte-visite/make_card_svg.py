"""KAM ART CLOTHING — premium business card (front only), 85 x 55 mm, vector SVG.

Run:  python carte-visite/make_card_svg.py      (needs: pip install segno)
Writes (in carte-visite/):
  carte-kamart-recto.svg   print file: 91 x 61 mm (3 mm bleed on each side), units in mm
  carte-kamart.html        page shown in the Artifact (card + guides + copy button)
"""
import os

import segno

HERE = os.path.dirname(os.path.abspath(__file__))
URL = 'https://kam-art-clothing.com/fr'

# ---- palette (fixed: this is a printed object) ----
INK = '#131015'        # matte black with a slight aubergine bias (nod to the purple brand)
GOLD = '#C6A46A'       # champagne gold
GOLD_SOFT = '#9E8558'
IVORY = '#ECE6DA'
MUTED = '#A39A8E'
PAPER = '#F4EFE5'      # QR backing

FONT_DISPLAY = "'Bodoni Moda', 'Didot', 'Bodoni 72', Georgia, serif"
FONT_TEXT = "'Jost', 'Futura', 'Century Gothic', Arial, sans-serif"
FONTS_CSS = ("https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500;6..96,600"
             "&family=Jost:wght@300;400;500&display=swap")


def qr_path(x0, y0, size):
    """Vector QR as one <path>, one sub-path per run of dark modules (no anti-alias seams)."""
    q = segno.make(URL, error='q')
    m = [list(r) for r in q.matrix]
    n = len(m)
    s = size / n
    d = []
    for y, row in enumerate(m):
        x = 0
        while x < n:
            if row[x]:
                start = x
                while x < n and row[x]:
                    x += 1
                d.append(f'M{x0 + start * s:.4f} {y0 + y * s:.4f}h{(x - start) * s:.4f}v{s:.4f}h{-(x - start) * s:.4f}z')
            else:
                x += 1
    return ''.join(d), n, s, m


# ---- fine line icons, 3 x 3 mm, drawn around (cx, cy) ----
def icon(kind, cx, cy):
    st = f'fill="none" stroke="{GOLD}" stroke-width="0.17" stroke-linecap="round" stroke-linejoin="round"'
    if kind == 'phone':
        return (f'<path {st} d="M{cx-1.05} {cy-1.2}c0.25-0.2 0.55-0.2 0.7 0.05l0.35 0.6c0.12 0.22 0.05 0.45-0.15 0.6'
                f'l-0.2 0.15c0.25 0.6 0.65 1 1.25 1.25l0.15-0.2c0.15-0.2 0.38-0.27 0.6-0.15l0.6 0.35'
                f'c0.25 0.15 0.25 0.45 0.05 0.7l-0.3 0.3c-0.3 0.3-0.8 0.35-1.25 0.1c-1-0.55-1.75-1.3-2.3-2.3'
                f'c-0.25-0.45-0.2-0.95 0.1-1.25z"/>')
    if kind == 'mail':
        return (f'<rect {st} x="{cx-1.3}" y="{cy-0.9}" width="2.6" height="1.8" rx="0.2"/>'
                f'<path {st} d="M{cx-1.2} {cy-0.75}l1.2 0.95l1.2-0.95"/>')
    if kind == 'web':
        return (f'<circle {st} cx="{cx}" cy="{cy}" r="1.2"/>'
                f'<ellipse {st} cx="{cx}" cy="{cy}" rx="0.5" ry="1.2"/>'
                f'<path {st} d="M{cx-1.2} {cy}h2.4"/>')
    if kind == 'pin':
        return (f'<path {st} d="M{cx} {cy+1.35}c-0.75-0.8-1.15-1.45-1.15-2.05a1.15 1.15 0 0 1 2.3 0'
                f'c0 0.6-0.4 1.25-1.15 2.05z"/><circle {st} cx="{cx}" cy="{cy-0.7}" r="0.4"/>')
    raise ValueError(kind)


def card_svg(standalone):
    """SVG in mm. viewBox includes 3 mm bleed (-3..88 x -3..58); trim box is 0..85 x 0..55."""
    qr_inner = 16.4                      # dark-module area
    qd, n, s, _ = qr_path(0, 0, qr_inner)
    quiet = 4 * s                        # 4-module quiet zone (ISO 18004)
    box = qr_inner + 2 * quiet
    bx, by = 85 - 5 - box, 5             # 5 mm from the trim edges
    t = []
    fonts = (f'<style>@import url("{FONTS_CSS}");</style>' if standalone else '')
    t.append(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 91 61" width="91mm" height="61mm"
  role="img" aria-labelledby="card-title" class="card-svg">
  <title id="card-title">Carte de visite KAM ART CLOTHING</title>
  {fonts}
  <defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="3.2" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/>
    </filter>
    <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.035"/>
      <stop offset="0.55" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <!-- ground, running into the bleed -->
  <rect x="-3" y="-3" width="91" height="61" fill="{INK}"/>
  <rect x="-3" y="-3" width="91" height="61" fill="url(#sheen)"/>
  <rect x="-3" y="-3" width="91" height="61" filter="url(#grain)"/>''')

    # brand block (focal point)
    t.append(f'''
  <g class="brand">
    <text x="6" y="14.2" font-family="{FONT_DISPLAY}" font-weight="500" font-size="9.4"
      letter-spacing="0.55" fill="{IVORY}">KAM ART</text>
    <text x="6.25" y="19.6" font-family="{FONT_TEXT}" font-weight="400" font-size="2.35"
      letter-spacing="1.55" fill="{GOLD}">CLOTHING</text>
    <path d="M6.25 22.4h9.5" stroke="{GOLD}" stroke-width="0.14"/>
    <text x="6.25" y="25.6" font-family="{FONT_TEXT}" font-weight="300" font-size="1.85"
      letter-spacing="0.28" fill="{MUTED}">Bureau d’étude textile · Prêt-à-porter · Tunisie</text>
  </g>''')

    # QR with paper backing + caption
    t.append(f'''
  <g class="qr">
    <rect x="{bx:.3f}" y="{by:.3f}" width="{box:.3f}" height="{box:.3f}" rx="0.6" fill="{PAPER}"/>
    <path transform="translate({bx + quiet:.4f} {by + quiet:.4f})" fill="{INK}" d="{qd}"/>
    <text x="{bx + box / 2:.3f}" y="{by + box + 2.6:.3f}" text-anchor="middle" font-family="{FONT_TEXT}"
      font-weight="400" font-size="1.45" letter-spacing="0.2" fill="{GOLD}">DÉCOUVRIR NOS SERVICES</text>
  </g>''')

    # contact rows: icon column at x=7.5, text at x=10.4
    fs = 2.15
    tx = 10.4
    rows = [
        ('phone', 35.2, ['+216 29 316 305']),
        ('mail', 39.3, ['meher.kamoun69@gmail.com']),
        ('web', 43.4, ['kam-art-clothing.com/fr']),
        ('pin', 47.5, ['Rue de la Parfumerie, Z.I. Ksar Saïd, Manouba, Tunisie',
                       'Au-dessus de Carrefour Market · 5ᵉ étage · Bureau N°513']),
    ]
    t.append(f'\n  <path d="M6.25 30.7h73.75" stroke="{GOLD_SOFT}" stroke-width="0.09" stroke-opacity="0.7"/>')
    t.append('\n  <g class="contacts">')
    for kind, y, lines in rows:
        t.append(icon(kind, 7.6, y - 0.72))
        for i, ln in enumerate(lines):
            size = fs if i == 0 else 1.8
            col = IVORY if i == 0 else MUTED
            t.append(f'<text x="{tx}" y="{y + i * 2.65:.2f}" font-family="{FONT_TEXT}" font-weight="400" '
                     f'font-size="{size}" letter-spacing="0.08" fill="{col}">{ln}</text>')
    t.append('</g>')

    # print guides (hidden unless toggled on the page)
    t.append('''
  <g class="guides" fill="none" stroke-width="0.12">
    <rect x="0" y="0" width="85" height="55" stroke="#ff4d6d"/>
    <rect x="4" y="4" width="77" height="47" stroke="#3ec6ff" stroke-dasharray="0.8 0.6"/>
  </g>
</svg>''')
    return ''.join(t)


def page(svg):
    return f'''<title>Carte KAM ART</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS_CSS}">
<style>
  /* Layout: one card on a quiet studio table, guides toggle and print notes underneath. */
  :root {{
    --bg: #ebe7e1; --surface: #f6f3ee; --fg: #1d1a1f; --muted: #6b6470; --line: #d6d0c7; --accent: #8a6d3b;
    --display: {FONT_DISPLAY}; --text: {FONT_TEXT};
  }}
  @media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{
    --bg: #1b191d; --surface: #232026; --fg: #ece6da; --muted: #a39a8e; --line: #36313a; --accent: #c6a46a; color-scheme: dark }} }}
  :root[data-theme="dark"] {{
    --bg: #1b191d; --surface: #232026; --fg: #ece6da; --muted: #a39a8e; --line: #36313a; --accent: #c6a46a; color-scheme: dark }}
  body {{ background: var(--bg); color: var(--fg); font-family: var(--text); }}
  .wrap {{ max-width: 980px; margin: 0 auto; padding-block: 40px 56px;
    padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px));
    display: grid; gap: 28px; }}
  header {{ display: grid; gap: 6px; }}
  h1 {{ font-family: var(--display); font-weight: 500; font-size: clamp(26px, 4vw, 38px); margin: 0; letter-spacing: .01em; text-wrap: balance; }}
  .sub {{ color: var(--muted); margin: 0; font-size: 15px; }}
  .stage {{ display: grid; place-items: center; padding: clamp(16px, 5vw, 56px); background: var(--surface);
    border: 1px solid var(--line); border-radius: 4px; }}
  .card {{ width: 100%; max-width: 760px; aspect-ratio: 85 / 55; overflow: hidden; border-radius: 1.2%;
    box-shadow: 0 1px 2px rgba(0,0,0,.25), 0 24px 48px -18px rgba(0,0,0,.45); }}
  .card svg {{ display: block; width: calc(100% * 91 / 85); height: auto; margin: calc(-100% * 3 / 85) 0 0 calc(-100% * 3 / 85); }}
  .card .guides {{ display: none; }}
  .stage.show-guides .card {{ overflow: visible; border-radius: 0; box-shadow: none; outline: 1px dashed var(--line); outline-offset: 0; }}
  .stage.show-guides .guides {{ display: inline; }}
  .controls {{ display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center; }}
  .controls label {{ display: inline-flex; gap: 8px; align-items: center; font-size: 14px; cursor: pointer; }}
  button {{ font: 500 14px var(--text); padding: 10px 16px; border-radius: 3px; border: 1px solid var(--fg);
    background: var(--fg); color: var(--bg); cursor: pointer; }}
  button:focus-visible, input:focus-visible {{ outline: 2px solid var(--accent); outline-offset: 2px; }}
  .status {{ font-size: 13px; color: var(--muted); min-height: 1.2em; }}
  .notes {{ display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }}
  .notes div {{ min-width: 0; border-top: 1px solid var(--line); padding-top: 12px; }}
  .notes h2 {{ font: 500 11px var(--text); letter-spacing: .14em; text-transform: uppercase; color: var(--accent); margin: 0 0 6px; }}
  .notes p {{ margin: 0; font-size: 14px; line-height: 1.55; color: var(--muted); }}
  .legend {{ font-size: 13px; color: var(--muted); }}
  .legend b {{ font-weight: 500; }}
  .sw {{ display: inline-block; width: 18px; height: 0; border-top: 2px solid; vertical-align: middle; margin-right: 6px; }}
  textarea {{ position: absolute; left: -9999px; }}
</style>

<div class="wrap">
  <header>
    <h1>KAM ART CLOTHING — carte de visite</h1>
    <p class="sub">Recto · 85 × 55 mm · noir mat et or champagne · QR vers kam-art-clothing.com/fr</p>
  </header>

  <div class="stage" id="stage">
    <div class="card">{svg}</div>
  </div>

  <div class="controls">
    <label for="guides-toggle"><input type="checkbox" id="guides-toggle"> Afficher les repères d’impression</label>
    <button type="button" id="copy-svg">Copier le SVG d’impression</button>
    <span class="status" id="status" role="status"></span>
  </div>
  <p class="legend" id="legend" hidden><span class="sw" style="border-color:#ff4d6d"></span><b>Trait de coupe</b> 85 × 55 mm ·
    <span class="sw" style="border-color:#3ec6ff"></span><b>Zone de sécurité</b> 4 mm · au-delà du trait : fond perdu de 3 mm</p>

  <section class="notes" aria-label="Notes d’impression">
    <div><h2>Format</h2><p>85 × 55 mm, fond perdu de 3 mm (fichier 91 × 61 mm). Tout le texte reste à 4 mm du bord.</p></div>
    <div><h2>QR code</h2><p>Vectoriel, correction d’erreur Q, marge blanche de 4 modules. Ouvre https://kam-art-clothing.com/fr.</p></div>
    <div><h2>Typographie</h2><p>Bodoni Moda pour le nom, Jost pour les coordonnées (Google Fonts). Faire vectoriser les textes par l’imprimeur.</p></div>
    <div><h2>Finition conseillée</h2><p>Papier mat 350 g ou plus, dorure à chaud sur le nom et les icônes. Le grain du fond peut être retiré pour une impression unie.</p></div>
  </section>
</div>

<script>
  const stage = document.getElementById('stage');
  const legend = document.getElementById('legend');
  document.getElementById('guides-toggle').addEventListener('change', (e) => {{
    stage.classList.toggle('show-guides', e.target.checked);
    legend.hidden = !e.target.checked;
  }});
  const status = document.getElementById('status');
  document.getElementById('copy-svg').addEventListener('click', () => {{
    const svg = stage.querySelector('svg').cloneNode(true);
    svg.querySelector('.guides')?.remove();
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    style.textContent = '@import url("{FONTS_CSS}");';
    svg.insertBefore(style, svg.firstChild.nextSibling);
    const text = '<?xml version="1.0" encoding="UTF-8"?>\\n' + new XMLSerializer().serializeToString(svg);
    const done = () => {{ status.textContent = 'SVG copié : collez-le dans un fichier .svg pour l’imprimeur.'; }};
    const fallback = () => {{
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta);
      ta.select(); try {{ document.execCommand('copy'); done(); }} catch (_) {{ status.textContent = 'Copie impossible ici.'; }}
      ta.remove();
    }};
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }});
</script>
'''


def main():
    with open(os.path.join(HERE, 'carte-kamart-recto.svg'), 'w', encoding='utf-8') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n' + card_svg(standalone=True).replace(
            '<g class="guides"', '<g class="guides" display="none"'))
    with open(os.path.join(HERE, 'carte-kamart.html'), 'w', encoding='utf-8') as f:
        f.write(page(card_svg(standalone=False)))
    _, n, _, m = qr_path(0, 0, 1)
    print('ok, QR', n, 'modules')


if __name__ == '__main__':
    main()
