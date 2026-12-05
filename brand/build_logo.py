"""Build Dadname 'Dāl Gavel' logo SVGs with outlined text.
Usage: python -I build_logo.py <fonts_dir> <out_dir>
"""
import io, os, sys
import xml.etree.ElementTree as ET
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONTS, OUT = sys.argv[1], sys.argv[2]
INK, SAFFRON, SAFFRON_DARK, HIGHLIGHT, PAPER = "#101828", "#E0A526", "#B07A0E", "#F2C35B", "#F8F5EF"


def load(name, loc):
    f = instancer.instantiateVariableFont(TTFont(os.path.join(FONTS, name)), loc)
    b = io.BytesIO(); f.save(b); data = b.getvalue()
    return TTFont(io.BytesIO(data)), data


def outline(font, text, size):
    """Shaped text as one SVG path at baseline 0, origin x 0. Returns (d, bounds, advance)."""
    tt, data = font
    face = hb.Face(data); hbf = hb.Font(face)
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(hbf, buf, {})
    scale = size / face.upem
    gs, order = tt.getGlyphSet(), tt.getGlyphOrder()
    sp, bp, x = SVGPathPen(gs), BoundsPen(gs), 0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):  # visual order: RTL already reversed
        t = (scale, 0, 0, -scale, (x + pos.x_offset) * scale, -pos.y_offset * scale)
        gs[order[info.codepoint]].draw(TransformPen(sp, t))
        gs[order[info.codepoint]].draw(TransformPen(bp, t))
        x += pos.x_advance
    assert bp.bounds, f"no outlines for {text!r}"
    return sp.getCommands(), bp.bounds, x * scale


def mark(stroke, dx=0, dy=0, detail=True, k=1.0):
    """The gavel-shaped د in a 100-unit box. Bounds: x 16.5..74, y 6.6..76.
    The head is drawn in its own frame: long axis = x, the handle leaves along +y."""
    if detail:  # cap bands with a fine ring, top highlight, collar at the handle joint
        head = (f'<rect x="-17" y="-8.5" width="34" height="17" rx="4.5" fill="{SAFFRON_DARK}"/>'
                f'<rect x="-12.5" y="-8.5" width="25" height="17" fill="{SAFFRON}"/>'
                f'<rect x="-12.5" y="-8.5" width="25" height="3.2" fill="{HIGHLIGHT}"/>'
                f'<rect x="-15.4" y="-8.5" width="1.2" height="17" fill="{SAFFRON}"/>'
                f'<rect x="14.2" y="-8.5" width="1.2" height="17" fill="{SAFFRON}"/>'
                f'<rect x="-4" y="8" width="8" height="3" rx="1" fill="{SAFFRON_DARK}"/>')
        block = (f'<rect x="29" y="58.5" width="40" height="5" rx="2" fill="{stroke}"/>'
                 f'<rect x="24" y="65" width="50" height="11" rx="3.5" fill="{stroke}"/>')
    else:       # small sizes: solid head, one-piece block
        head = f'<rect x="-17" y="-8.5" width="34" height="17" rx="4.5" fill="{SAFFRON}"/>'
        block = f'<rect x="24" y="61" width="50" height="15" rx="4" fill="{stroke}"/>'
    return (f'<g transform="translate({dx:.2f} {dy:.2f})">'
            f'<path d="M40.5 30.5 L63 57.5" stroke="{stroke}" stroke-width="{8.5 * k:g}" stroke-linecap="round"/>'
            f'<g transform="translate(35 24) rotate(-40)">{head}</g>{block}</g>')


MX0, MY0, MX1, MY1 = 16.5, 6.6, 74, 76
MCY = (MY0 + MY1) / 2
PAD = 4


def svg(w, h, body, title, x0=0, y0=0):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.2f} {y0:.2f} {w:.2f} {h:.2f}" '
            f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n')


def write(name, content):
    with open(os.path.join(OUT, name), "w") as f:
        f.write(content)


readex = load("readex.ttf", {"wght": 700, "HEXP": 0})
sora = load("sora.ttf", {"wght": 700})

# Symbol alone (light and dark backgrounds)
for suffix, ink in (("", INK), ("-white", PAPER)):
    write(f"dadname-symbol{suffix}.svg",
          svg(MX1 - MX0 + 2 * PAD, MY1 - MY0 + 2 * PAD, mark(ink), "Dadname", MX0 - PAD, MY0 - PAD))

# App icon and favicon: mark optically centred in an ink tile
cx, cy = 50 - (MX0 + MX1) / 2, 50 - MCY
write("dadname-app-icon.svg", svg(100, 100,
      f'<rect width="100" height="100" rx="24" fill="{INK}"/>' + mark(PAPER, cx, cy), "Dadname"))
write("favicon.svg", svg(100, 100,
      f'<rect width="100" height="100" rx="22" fill="{INK}"/>' + mark(PAPER, cx, cy, detail=False, k=1.35), "Dadname"))

# Persian lockup (RTL): wordmark left, symbol right
fa_d, (bx0, by0, bx1, by1), _ = outline(readex, "دادنامه", 54)
GAP, mark_w = 16, MX1 - MX0
fa_w = bx1 - bx0
fa_tx, fa_ty = -bx0, MCY - MY0 - (by0 + by1) / 2
top, bottom = min(0, fa_ty + by0), max(MY1 - MY0, fa_ty + by1)
for suffix, ink in (("", INK), ("-white", PAPER)):
    body = (f'<path transform="translate({fa_tx:.2f} {fa_ty:.2f})" fill="{ink}" d="{fa_d}"/>'
            + mark(ink, fa_w + GAP - MX0, -MY0))
    write(f"dadname-logo-fa{suffix}.svg",
          svg(fa_w + GAP + mark_w + 2 * PAD, bottom - top + 2 * PAD, body, "دادنامه", -PAD, top - PAD))

# Latin lockup (LTR): symbol left, "dadname" with a saffron full stop
en_d, (ex0, ey0, ex1, ey1), en_adv = outline(sora, "dadname", 34)
dot_d, (_, _, dot_x1, _), _ = outline(sora, ".", 34)
en_tx, en_ty = mark_w + 12 - ex0, MCY - MY0 - (ey0 + ey1) / 2
top, bottom = min(0, en_ty + ey0), max(MY1 - MY0, en_ty + ey1)
for suffix, ink, dot in (("", INK, SAFFRON_DARK), ("-white", PAPER, SAFFRON)):
    body = (mark(ink, -MX0, -MY0)
            + f'<path transform="translate({en_tx:.2f} {en_ty:.2f})" fill="{ink}" d="{en_d}"/>'
            + f'<path transform="translate({en_tx + en_adv:.2f} {en_ty:.2f})" fill="{dot}" d="{dot_d}"/>')
    write(f"dadname-logo-en{suffix}.svg",
          svg(en_tx + en_adv + dot_x1 + 2 * PAD, bottom - top + 2 * PAD, body, "Dadname", -PAD, top - PAD))

# Self-check: every file parses, has a viewBox and drawable content
for n in sorted(os.listdir(OUT)):
    root = ET.parse(os.path.join(OUT, n)).getroot()
    assert root.get("viewBox") and len(list(root.iter())) > 3, n
    print("ok", n, root.get("viewBox"), os.path.getsize(os.path.join(OUT, n)), "bytes")
