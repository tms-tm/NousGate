"""Build the Gatey mascot SVGs (main, expressions sheet, favicon).

Gatey is an AND gate (the D-shaped body) standing on two gull-wing chip
pins, with a bit-toggle switch on its head. All three files are generated
from the same part shapes so the expressions really reuse the same paper
pieces. Run:  python build_gatey.py   (writes next to this file)

Colours live in COL and in each file's <style> block, so either edit here and
rebuild, or edit the <style> block of an output SVG directly.
"""
import os

OUT = os.path.dirname(os.path.abspath(__file__))

COL = {
    "ink": "#2B1B3D", "paper": "#FFF6E0", "bg": "#1B1445",
    "body": "#FFC93C", "body_shade": "#E0A100",
    "accent": "#1FC8B5", "accent_shade": "#129E8F",
    "coral": "#FF5C5C",
}

GROUND = 516          # y where the die-cut stands on the page
SHADOW_SKEW = 0.35    # how far the cast shadow leans back-right
SHADOW_FLAT = 0.15    # how flat the cast shadow lies on the floor


def P(*pts):
    """Polygon points -> path data."""
    return "M" + " L".join(f"{x} {y}" for x, y in pts) + " Z"


# ---------------------------------------------------------------- shapes
# Every paper piece is one closed shape. Fill/stroke come from <use> classes.
SHAPES = {
    # AND-gate D: flat back on the left, half-round "output" side on the right
    "s-body": "M197 175 H290 A130 130 0 0 1 290 435 H197 Q175 435 175 413 V197 Q175 175 197 175 Z",
    # gull-wing chip pins (DIP shoulder, narrow lead, foot bent forward)
    "s-leg-l": P((200, 400), (246, 400), (246, 452), (238, 462), (238, 476), (262, 476),
                 (262, 502), (208, 502), (208, 462), (200, 452)),
    # right pin has its toe corner folded over (the curled corner)
    "s-leg-r": P((300, 400), (346, 400), (346, 452), (338, 462), (338, 476), (342, 476),
                 (362, 496), (362, 502), (308, 502), (308, 462), (300, 452)),
    "s-switch-base": "M238 134 H302 Q314 134 314 146 V186 H226 V146 Q226 134 238 134 Z",
    "s-lever": "M255 146 V91 A15 15 0 0 1 285 91 V146 Z",
    # arms: chunky tapered mittens cut from the body paper, root tucked into the body
    "s-arm-back-down": ("M196 296 C170 296 148 310 138 336 C132 352 124 368 124 384 C124 404 140 414 156 410 "
                        "C172 406 176 390 178 376 C180 364 188 356 196 354 Z"),
    "s-arm-back-up": ("M196 338 C168 336 144 318 132 290 C122 266 112 236 112 210 C112 184 130 168 148 172 "
                      "C166 176 172 194 170 212 C168 236 172 262 196 284 Z"),
    "s-arm-back-scratch": ("M196 332 C162 330 134 306 124 272 C116 242 120 206 138 182 C150 166 168 154 186 158 "
                           "C202 162 204 182 192 190 C178 200 168 214 166 232 C164 254 176 272 196 288 Z"),
    "s-arm-front-down": ("M396 316 C426 314 450 330 462 356 C470 372 478 390 470 404 C462 418 440 416 432 402 "
                         "C426 390 420 378 412 370 C406 364 400 360 396 360 Z"),
    "s-arm-front-up": ("M400 348 C432 346 460 318 474 286 C484 262 494 236 490 216 C486 196 464 192 454 204 "
                       "C446 214 446 232 440 250 C432 272 420 290 398 298 Z"),
    "s-arm-front-point": ("M398 294 C430 286 460 282 488 284 L524 286 C536 287 538 303 525 305 L503 307 "
                          "C508 318 500 330 486 330 C460 330 430 336 400 344 Z"),
    # props (their own little die-cuts)
    "s-bug": "M488 306 A40 30 0 1 1 568 306 A40 30 0 1 1 488 306 Z",
    "s-bang-bar": "M480 120 Q492 112 503 120 L497 182 Q488 190 478 182 Z",
    "s-bang-dot": "M486 210 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0 Z",
    "s-cloud": ("M470 160 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 Z "
                "M502 138 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 Z "
                "M542 152 m-32 0 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0 Z "
                "M516 180 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 Z "
                "M440 224 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 Z "
                "M422 252 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 Z"),
}
LEVER_TILT = 'transform="rotate(10 270 146)"'


def style(line=4, cut=28, feature=9):
    c = COL
    return f"""<style>
    .bg{{fill:{c['bg']}}}
    .body{{fill:{c['body']}}} .body-shade{{fill:{c['body_shade']}}}
    .accent{{fill:{c['accent']}}} .accent-shade{{fill:{c['accent_shade']}}}
    .coral{{fill:{c['coral']}}} .ink{{fill:{c['ink']}}} .paper{{fill:{c['paper']}}}
    .line{{fill:none;stroke:{c['ink']};stroke-width:{line};stroke-linejoin:round;stroke-linecap:round}}
    .line-thin{{fill:none;stroke:{c['ink']};stroke-width:{line*0.75};stroke-linejoin:round;stroke-linecap:round}}
    .feature{{fill:none;stroke:{c['ink']};stroke-width:{feature};stroke-linecap:round;stroke-linejoin:round}}
    .cut{{fill:{c['paper']};stroke:{c['paper']};stroke-width:{cut};stroke-linejoin:round;stroke-linecap:round}}
    .edge-tint{{fill:{c['ink']};stroke:{c['ink']};stroke-width:{cut};stroke-linejoin:round;opacity:.3}}
    .cast{{fill:#000;stroke:#000;stroke-width:{cut};stroke-linejoin:round;opacity:.32}}
    .grain{{fill:#000;stroke:#000;stroke-width:{cut};stroke-linejoin:round;opacity:.16}}
    .crease{{fill:none;stroke:{c['body_shade']};stroke-width:2.5;stroke-linecap:round}}
    .crease-hi{{fill:none;stroke:{c['paper']};stroke-width:2;stroke-linecap:round;opacity:.55}}
    .glyph-ink{{fill:none;stroke:{c['ink']};stroke-width:4;stroke-linecap:round;stroke-linejoin:round}}
    .glyph-paper{{fill:none;stroke:{c['paper']};stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round}}
    .label{{fill:{c['paper']};font:600 26px system-ui,'Segoe UI',sans-serif;letter-spacing:.04em;opacity:.75}}
  </style>"""


GRAIN_FILTER = """<filter id="paper-grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="11" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.17  0 0 0 0 0.11  0 0 0 0 0.24  2.2 0 0 0 -0.95" result="specks"/>
      <feComposite in="specks" in2="SourceAlpha" operator="in"/>
    </filter>"""


def shape_defs(ids):
    out = []
    for i in ids:
        extra = " " + LEVER_TILT if i == "s-lever" else ""
        out.append(f'<path id="{i}" d="{SHAPES[i]}"{extra}/>')
        out.append(f'<clipPath id="clip-{i}"><use href="#{i}"/></clipPath>')
    return "\n    ".join(out)


def paper(sid, base, shade, dx, dy, inside=""):
    """One cel-shaded paper piece: shade colour, lit colour shifted up-left
    (leaves one hard-edged shade shape on the bottom-right), then ink line."""
    return (f'<g clip-path="url(#clip-{sid})"><use href="#{sid}" class="{shade}"/>'
            f'<use href="#{sid}" class="{base}" transform="translate({dx} {dy})"/>{inside}</g>'
            f'<use href="#{sid}" class="line"/>')


# ---------------------------------------------------------------- glyphs
def g1(cx, cy, h, cls):
    return (f'<path class="{cls}" d="M{cx-.2*h:.1f} {cy-.28*h:.1f} L{cx+.04*h:.1f} {cy-.5*h:.1f} V{cy+.5*h:.1f} '
            f'M{cx-.22*h:.1f} {cy+.5*h:.1f} H{cx+.3*h:.1f}"/>')


def g0(cx, cy, h, cls):
    return f'<ellipse class="{cls}" cx="{cx}" cy="{cy}" rx="{.27*h:.1f}" ry="{.5*h:.1f}"/>'


def gq(cx, cy, h, cls):
    return (f'<path class="{cls}" d="M{cx-.3*h:.1f} {cy-.22*h:.1f} Q{cx-.3*h:.1f} {cy-.5*h:.1f} {cx:.1f} {cy-.5*h:.1f} '
            f'Q{cx+.32*h:.1f} {cy-.5*h:.1f} {cx+.32*h:.1f} {cy-.22*h:.1f} Q{cx+.32*h:.1f} {cy:.1f} {cx:.1f} {cy+.08*h:.1f} V{cy+.2*h:.1f}"/>'
            f'<circle cx="{cx}" cy="{cy+.44*h:.1f}" r="{.08*h:.1f}" class="ink"/>')


# ---------------------------------------------------------------- parts
def legs():
    return (paper("s-leg-l", "accent", "accent-shade", -8, -6) +
            paper("s-leg-r", "accent", "accent-shade", -8, -6) +
            # curled toe: the folded-over corner shows the paper's back
            '<path class="paper" d="M342 476 L362 496 Q351 501 342 496 Q337 486 342 476 Z"/>'
            '<path class="line-thin" d="M342 476 L362 496 Q351 501 342 496 Q337 486 342 476 Z"/>')


def switch(glyphs=True):
    s = paper("s-switch-base", "accent", "accent-shade", -6, -5)
    lever = '<use href="#s-lever" class="coral"/><use href="#s-lever" class="line"/>'
    if glyphs:
        lever += f'<g {LEVER_TILT}>{g1(270, 106, 26, "glyph-paper")}</g>'
        s += g0(243, 158, 14, "glyph-ink")          # tiny "0": the off position
    # bushing the lever pivots in
    return s + lever + '<ellipse class="ink" cx="270" cy="141" rx="17" ry="6"/>'


def body(creases=True):
    inside = ""
    if creases:
        inside = ('<path class="crease" d="M233 177 L225 433"/><path class="crease-hi" d="M236.5 177 L228.5 433"/>'
                  '<path class="crease" d="M328 435 L414 354"/><path class="crease-hi" d="M325 432 L411 351"/>'
                  '<path class="crease" d="M175 268 L214 286"/><path class="crease-hi" d="M175 264.5 L215 283"/>')
    return paper("s-body", "body", "body-shade", -16, -14, inside)


def belly(bits=(1, 0, 1), alert=None):
    s = '<rect class="paper" x="226" y="366" width="118" height="44" rx="9"/><rect class="line" x="226" y="366" width="118" height="44" rx="9"/>'
    for i, b in enumerate(bits):
        x = 235 + i * 36
        cls = "coral" if alert == i else ("accent" if b else "ink")
        s += f'<rect class="{cls}" x="{x}" y="374" width="28" height="28" rx="6"/><rect class="line-thin" x="{x}" y="374" width="28" height="28" rx="6"/>'
        s += g1(x + 14, 388, 16, "glyph-ink") if b else g0(x + 14, 388, 16, "glyph-ink" if alert == i else "glyph-paper")
    return s


def arm(sid):
    return paper(sid, "body", "body-shade", -7, -6)


MOUTH_CLIP = {}


def mouth(d, tongue, mid):
    """Open D-shaped mouth (a little AND gate on its side) with a tongue."""
    return (f'<clipPath id="{mid}"><path d="{d}"/></clipPath>'
            f'<path class="ink" d="{d}"/><g clip-path="url(#{mid})">{tongue}</g>'
            f'<path class="line" d="{d}"/>')


def face(kind):
    if kind == "neutral":
        return ('<ellipse class="ink" cx="305" cy="262" rx="15" ry="21"/>'
                '<ellipse class="ink" cx="370" cy="254" rx="18.5" ry="26"/>'
                '<circle class="paper" cx="300" cy="253" r="5"/><circle class="paper" cx="364" cy="242" r="6.5"/>'
                '<circle class="paper" cx="376" cy="266" r="2.5"/>'
                '<path class="feature" d="M349 215 Q371 194 395 209"/>' +
                mouth("M316 306 L368 300 Q372 342 344 346 Q314 348 316 306 Z",
                      '<ellipse class="coral" cx="347" cy="345" rx="17" ry="11"/>', "m-neutral"))
    if kind == "happy":
        return ('<path class="feature" d="M291 268 Q305 247 319 268"/>'
                '<path class="feature" style="stroke-width:10.5" d="M352 263 Q370 233 389 263"/>'
                '<path class="feature" d="M350 208 Q372 186 397 202"/>' +
                mouth("M306 300 L380 291 Q386 352 346 356 Q302 357 306 300 Z",
                      '<ellipse class="coral" cx="348" cy="356" rx="24" ry="14"/>', "m-happy"))
    if kind == "thinking":
        return ('<path class="feature" d="M292 264 L318 259"/>'
                '<ellipse class="ink" cx="373" cy="247" rx="18.5" ry="26"/>'
                '<circle class="paper" cx="378" cy="236" r="6.5"/>'
                '<path class="feature" d="M347 204 Q369 182 398 193"/>' +
                mouth("M326 318 L360 312 Q362 336 345 337 Q326 338 326 318 Z", "", "m-thinking") +
                '<path class="coral" d="M351 326 Q371 319 375 333 Q374 346 358 339 Z"/>'
                '<path class="line-thin" d="M351 326 Q371 319 375 333 Q374 346 358 339"/>')
    if kind == "bug":
        return ('<circle class="paper" cx="304" cy="258" r="19"/><circle class="line" cx="304" cy="258" r="19"/>'
                '<circle class="paper" cx="370" cy="249" r="27"/><circle class="line" cx="370" cy="249" r="27"/>'
                '<circle class="ink" cx="313" cy="259" r="8"/><circle class="ink" cx="383" cy="250" r="10.5"/>'
                '<path class="feature" d="M346 199 Q371 173 399 189"/>' +
                mouth("M327 300 L365 296 Q370 352 347 353 Q324 353 327 300 Z",
                      '<ellipse class="coral" cx="347" cy="351" rx="15" ry="10"/>', "m-bug"))
    raise ValueError(kind)


def silhouette(gid, arm_back, arm_front):
    return (f'<g id="{gid}">' + "".join(f'<use href="#{s}"/>' for s in
            ("s-leg-l", "s-leg-r", arm_back, "s-switch-base", "s-lever", "s-body", arm_front)) + "</g>")


CAST = (f'transform="matrix(1 0 {-SHADOW_SKEW} {SHADOW_FLAT} {SHADOW_SKEW*GROUND:.1f} '
        f'{(1-SHADOW_FLAT)*GROUND:.1f})"')


def figure(sil, arm_back, arm_front, kind, bits=(1, 0, 1), alert=None, pid=""):
    """Full layered figure: cast shadow, paper edge, die-cut, pieces, grain."""
    return f"""<g id="{pid}cast-shadow"><use href="#{sil}" class="cast" {CAST}/></g>
    <g id="{pid}paper-edge" transform="translate(6 7)"><use href="#{sil}" class="cut"/><use href="#{sil}" class="edge-tint"/></g>
    <g id="{pid}diecut"><use href="#{sil}" class="cut"/></g>
    <g id="{pid}legs">{legs()}</g>
    <g id="{pid}arm-back">{arm(arm_back)}</g>
    <g id="{pid}switch">{switch()}</g>
    <g id="{pid}body">{body()}</g>
    <g id="{pid}belly-bits">{belly(bits, alert)}</g>
    <g id="{pid}face">{face(kind)}</g>
    <g id="{pid}arm-front">{arm(arm_front)}</g>
    <g id="{pid}paper-grain"><use href="#{sil}" class="grain" filter="url(#paper-grain)"/></g>"""


def prop_cut(sid):
    return f'<use href="#{sid}" class="cut" transform="translate(6 7)"/><use href="#{sid}" class="edge-tint" transform="translate(6 7)"/><use href="#{sid}" class="cut"/>'


BASE_IDS = ["s-body", "s-leg-l", "s-leg-r", "s-switch-base", "s-lever"]


def write(name, text):
    with open(os.path.join(OUT, name), "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


# ---------------------------------------------------------------- main
def build_main():
    ids = BASE_IDS + ["s-arm-back-down", "s-arm-front-down"]
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600" role="img" aria-labelledby="t d">
  <title id="t">Gatey, the NousGate mascot</title>
  <desc id="d">A papercraft AND gate with a face, standing on two chip-pin legs, with a bit toggle switch on its head set to 1 and three belly lights reading 1 0 1.</desc>
  {style()}
  <defs>
    {GRAIN_FILTER}
    {shape_defs(ids)}
    {silhouette("silhouette", "s-arm-back-down", "s-arm-front-down")}
  </defs>
  <rect id="background" class="bg" width="600" height="600"/>
  <g id="gatey">
    {figure("silhouette", "s-arm-back-down", "s-arm-front-down", "neutral")}
  </g>
</svg>
"""


# ---------------------------------------------------------------- expressions
def build_expressions():
    ids = BASE_IDS + ["s-arm-back-down", "s-arm-back-up", "s-arm-back-scratch",
                      "s-arm-front-down", "s-arm-front-up", "s-arm-front-point",
                      "s-bug", "s-bang-bar", "s-bang-dot", "s-cloud"]
    poses = [
        ("happy", "s-arm-back-up", "s-arm-front-up", "happy", (1, 1, 1), None, 0, ""),
        ("thinking", "s-arm-back-scratch", "s-arm-front-down", "thinking", (1, 0, 1), None, 0,
         # thought bubble: outline pass first, fill pass on top = one merged outline
         f'<g id="thinking-bubble">{prop_cut("s-cloud")}<use href="#s-cloud" class="line" style="stroke-width:8"/>'
         f'<use href="#s-cloud" class="paper"/>{gq(506, 160, 48, "glyph-ink")}'
         f'<use href="#s-cloud" class="grain" filter="url(#paper-grain)"/></g>'),
        ("bug", "s-arm-back-down", "s-arm-front-point", "bug", (1, 0, 1), 1, -70,
         f'<g id="bug-found-bug" transform="translate(10 0)">{prop_cut("s-bug")}'
         '<use href="#s-bug" class="paper"/><use href="#s-bug" class="line"/>'
         '<path class="line" d="M514 292 L506 282 M528 290 L528 280 M542 292 L550 282 M514 320 L506 330 M528 322 L528 332 M542 320 L550 330"/>'
         '<ellipse class="coral" cx="530" cy="306" rx="22" ry="17"/><ellipse class="line" cx="530" cy="306" rx="22" ry="17"/>'
         '<path class="line" d="M512 306 H552"/><circle class="ink" cx="522" cy="298" r="3.5"/><circle class="ink" cx="539" cy="314" r="3.5"/>'
         '<circle class="ink" cx="540" cy="297" r="2.5"/><circle class="ink" cx="504" cy="306" r="10"/>'
         '<path class="line-thin" d="M498 299 Q492 290 484 292 M498 313 Q492 322 484 320"/>'
         '<use href="#s-bug" class="grain" filter="url(#paper-grain)"/></g>'
         f'<g id="bug-found-bang" transform="translate(30 0)">{prop_cut("s-bang-bar")}{prop_cut("s-bang-dot")}'
         '<use href="#s-bang-bar" class="coral"/><use href="#s-bang-bar" class="line"/>'
         '<use href="#s-bang-dot" class="coral"/><use href="#s-bang-dot" class="line"/></g>'),
    ]
    labels = {"happy": "happy", "thinking": "thinking", "bug": "bug found!"}
    cells, sils = [], []
    for i, (key, ab, af, kind, bits, alert, shift, props) in enumerate(poses):
        sil = f"silhouette-{key}"
        sils.append(silhouette(sil, ab, af))
        cells.append(f"""<g id="expr-{key}" transform="translate({600*i} 0)">
    <g transform="translate({shift} 0)">
    {figure(sil, ab, af, kind, bits, alert, pid=key + "-")}
    </g>
    {props}
    <text class="label" x="300" y="578" text-anchor="middle">{labels[key]}</text>
  </g>""")
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 600" width="1800" height="600" role="img" aria-labelledby="t">
  <title id="t">Gatey expressions: happy, thinking, bug found</title>
  {style()}
  <defs>
    {GRAIN_FILTER}
    {shape_defs(ids)}
    {"".join(sils)}
  </defs>
  <rect id="background" class="bg" width="1800" height="600"/>
  {"".join(cells)}
</svg>
"""


# ---------------------------------------------------------------- favicon
def build_favicon():
    """Same shapes, thicker ink and border so they survive at 64px.
    Face is two eyes and a mouth; no glyphs, creases, grain or cast shadow."""
    ids = BASE_IDS + ["s-arm-back-down", "s-arm-front-down"]
    s = 0.126
    tx, ty = 32 - 302 * s, 32 - 290 * s
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-labelledby="t">
  <title id="t">Gatey</title>
  {style(line=11, cut=34)}
  <defs>
    {shape_defs(ids)}
    {silhouette("silhouette", "s-arm-back-down", "s-arm-front-down")}
  </defs>
  <rect id="background" class="bg" width="64" height="64" rx="14"/>
  <g id="gatey" transform="translate({tx:.2f} {ty:.2f}) scale({s})">
    <g id="paper-edge" transform="translate(9 10)"><use href="#silhouette" class="cut"/><use href="#silhouette" class="edge-tint"/></g>
    <g id="diecut"><use href="#silhouette" class="cut"/></g>
    <g id="legs">{paper("s-leg-l", "accent", "accent-shade", -10, -8)}{paper("s-leg-r", "accent", "accent-shade", -10, -8)}</g>
    <g id="arm-back">{paper("s-arm-back-down", "body", "body-shade", -10, -8)}</g>
    <g id="switch">{paper("s-switch-base", "accent", "accent-shade", -8, -6)}<use href="#s-lever" class="coral"/><use href="#s-lever" class="line"/></g>
    <g id="body">{paper("s-body", "body", "body-shade", -22, -20)}</g>
    <g id="face"><ellipse class="ink" cx="303" cy="262" rx="19" ry="27"/><ellipse class="ink" cx="370" cy="254" rx="23" ry="33"/>
      <path class="ink" d="M312 312 L372 304 Q378 356 344 358 Q308 360 312 312 Z"/></g>
    <g id="arm-front">{paper("s-arm-front-down", "body", "body-shade", -10, -8)}</g>
  </g>
</svg>
"""


if __name__ == "__main__":
    write("gatey.svg", build_main())
    write("gatey-expressions.svg", build_expressions())
    write("gatey-favicon.svg", build_favicon())
    print("wrote gatey.svg, gatey-expressions.svg, gatey-favicon.svg to", OUT)
