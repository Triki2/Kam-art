"""Business card for KAM ART CLOTHING — 85 x 55 mm, 3 mm bleed, 600 dpi.

Run:  python carte-visite/make_card.py   (needs Pillow and segno: pip install pillow segno)
Output (in carte-visite/):
  carte-visite-kamart.pdf        2 pages (front, back) with bleed — send this to the printer
  carte-recto.png / carte-verso.png   previews with bleed
"""
import io
import os

import segno
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(HERE, '..', 'public', 'images', 'logo.png')
URL = 'https://kam-art-clothing.com/fr'

DPI = 600
MM = DPI / 25.4
W_MM, H_MM, BLEED = 85, 55, 3
W, H = round((W_MM + 2 * BLEED) * MM), round((H_MM + 2 * BLEED) * MM)
B = round(BLEED * MM)          # bleed in px
SAFE = B + round(4 * MM)       # keep text 4 mm inside the trim line

NAVY, NAVY2 = (26, 16, 48), (37, 24, 66)
ACCENT, ACCENT_STRONG = (143, 63, 232), (118, 41, 207)
INK, GREY, WHITE = (22, 18, 31), (96, 90, 110), (255, 255, 255)

F = 'C:/Windows/Fonts/'
def font(name, size_pt):
    return ImageFont.truetype(F + name, round(size_pt * DPI / 72))

BOLD, REG, SEMI = 'segoeuib.ttf', 'segoeui.ttf', 'seguisb.ttf'
if not os.path.exists(F + SEMI):
    SEMI = BOLD


def mm(v):
    return round(v * MM)


def gradient(w, h, c1, c2):
    img = Image.new('RGB', (w, h), c1)
    d = ImageDraw.Draw(img)
    for x in range(w):
        t = x / (w - 1)
        d.line([(x, 0), (x, h)], fill=tuple(round(a + (b - a) * t) for a, b in zip(c1, c2)))
    return img


def front():
    img = gradient(W, H, NAVY, NAVY2)
    d = ImageDraw.Draw(img)
    # soft purple glow on the right
    glow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(glow).ellipse([W * 0.55, -H * 0.4, W * 1.35, H * 1.1], fill=70)
    from PIL import ImageFilter
    glow = glow.filter(ImageFilter.GaussianBlur(mm(10)))
    img.paste(Image.new('RGB', (W, H), ACCENT), (0, 0), glow)
    d = ImageDraw.Draw(img)

    # logo (rounded) on the left
    logo = Image.open(LOGO).convert('RGBA')
    lw = mm(30)
    lh = round(logo.height * lw / logo.width)
    logo = logo.resize((lw, lh), Image.LANCZOS)
    mask = Image.new('L', (lw, lh), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, lw - 1, lh - 1], radius=mm(3), fill=255)
    lx, ly = SAFE, (H - lh) // 2
    img.paste(logo, (lx, ly), mask)

    # text block on the right
    tx = lx + lw + mm(6)
    d.text((tx, mm(21)), 'KAM ART', font=font(BOLD, 17), fill=WHITE)
    d.text((tx, mm(29.5)), 'CLOTHING', font=font(SEMI, 9.5), fill=(205, 180, 250))
    d.line([(tx, mm(37)), (tx + mm(12), mm(37))], fill=ACCENT, width=mm(0.5))
    d.text((tx, mm(39)), 'Bureau d’étude textile', font=font(REG, 6.6), fill=(225, 220, 240))
    d.text((tx, mm(42.6)), 'Sous-traitance · Tunisie', font=font(REG, 6.6), fill=(225, 220, 240))
    d.text((tx, mm(47.2)), 'Meilleur partenaire textile !', font=font(SEMI, 5.6), fill=(190, 150, 250))
    return img


def qr_image(size_px):
    q = segno.make(URL, error='q')
    buf = io.BytesIO()
    q.save(buf, kind='png', scale=40, border=0, dark='#1a1030', light='#ffffff')
    buf.seek(0)
    return Image.open(buf).convert('RGB').resize((size_px, size_px), Image.NEAREST)


def back():
    img = Image.new('RGB', (W, H), WHITE)
    d = ImageDraw.Draw(img)
    # purple band on the left edge (runs into the bleed)
    d.rectangle([0, 0, B + mm(3), H], fill=ACCENT)

    x = B + mm(8)
    d.text((x, B + mm(6)), 'Meher Kammoun', font=font(BOLD, 10.5), fill=INK)
    d.text((x, B + mm(11.4)), 'Gérant — KAM ART CLOTHING', font=font(SEMI, 6.2), fill=ACCENT_STRONG)

    rows = [
        ('TÉL / WHATSAPP', ['+216 29 316 305']),
        ('E-MAIL', ['meher.kamoun69@gmail.com']),
        ('ADRESSE', ['Bureau N°513, 5ᵉ étage (au-dessus de Carrefour Market)',
                     'Rue de la Parfumerie, Z.I. Ksar Saïd, Manouba']),
        ('SITE WEB', ['kam-art-clothing.com']),
    ]
    y = B + mm(18.5)
    lab, val = font(BOLD, 4.6), font(REG, 6.3)
    for label, lines in rows:
        d.text((x, y), label, font=lab, fill=ACCENT)
        y += mm(2.4)
        for ln in lines:
            d.text((x, y), ln, font=val if len(ln) < 40 else font(REG, 5.4), fill=INK)
            y += mm(3.1)
        y += mm(1.6)

    # QR code on the right, with its caption
    qs = mm(21)
    qx = W - B - mm(5) - qs
    qy = B + mm(8)
    img.paste(qr_image(qs), (qx, qy))
    cap = font(SEMI, 5.2)
    for i, t in enumerate(['Scannez pour', 'visiter notre site']):
        tw = d.textlength(t, font=cap)
        d.text((qx + (qs - tw) / 2, qy + qs + mm(2) + i * mm(2.6)), t, font=cap, fill=GREY)
    return img


def main():
    f, b = front(), back()
    f.save(os.path.join(HERE, 'carte-recto.png'), dpi=(DPI, DPI))
    b.save(os.path.join(HERE, 'carte-verso.png'), dpi=(DPI, DPI))
    f.save(os.path.join(HERE, 'carte-visite-kamart.pdf'), save_all=True, append_images=[b], resolution=DPI)
    print('ok', W, H)


if __name__ == '__main__':
    main()
