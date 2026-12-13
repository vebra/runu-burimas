# -*- coding: utf-8 -*-
"""Papildomi mėnesio plano įrašai (1080x1350)."""
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

src = Path(__file__).with_name("build.py").read_text(encoding="utf-8")
ns = {"__file__": str(Path(__file__).with_name("build.py"))}
exec(src[:src.index("pages = {}")], ns)
page, chrome, DIVIDER, OUT, WORK = (ns[k] for k in ("page", "chrome", "DIVIDER", "OUT", "WORK"))

P = {}
deco, foot = chrome(10, "RUNES.LT/DIENOS-RUNA")
P["10-kasdiene-runa"] = page(f"""
<div class="post">{deco}
  <div class="eyebrow">Kiekvieną dieną</div>
  <div class="title" style="font-size:118px;margin-top:56px">Kasdienė<br>runa</div>
  <div class="medal"><span class="q gold">?</span></div>
  <div class="sub" style="font-size:54px;margin-top:56px">Viena runa. Viena žinutė dienai.</div>
  <div style="margin-top:34px">{DIVIDER}</div>
  <div class="body" style="margin-top:34px;font-size:38px">Kokia runa šiandien laukia <span style="color:#E9C46A;font-weight:600">tavęs</span>?</div>
  <div class="grow"></div>{foot}
</div>""", extra="""
.medal{position:relative;z-index:1;margin-top:50px;width:360px;height:360px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 50% 38%,#2B1552 0%,#150A2B 62%,#0C0519 100%);
  box-shadow:0 0 0 2px rgba(212,175,55,.85),0 0 0 14px rgba(13,5,32,.85),0 0 0 15.5px rgba(212,175,55,.4),0 0 120px rgba(212,175,55,.45),inset 0 0 70px rgba(124,58,237,.45)}
.q{font-family:'Cinzel',serif;font-weight:600;font-size:220px;line-height:1;filter:drop-shadow(0 0 26px rgba(233,196,106,.65))}
""")

deco, foot = chrome(12, "RUNES.LT/HOROSKOPAS")
P["12-gimimo-runa"] = page(f"""
<div class="post">{deco}
  <div class="eyebrow">Runų horoskopas</div>
  <div class="title" style="font-size:100px;margin-top:52px">Kokia tavo<br>gimimo runa?</div>
  <div class="sub" style="font-size:50px;margin-top:22px">Ji slypi tavo gimimo datoje</div>
  <div class="calc">
    <div class="step"><span class="lab">Gimimo data</span><span class="val">1990-05-17</span></div>
    <div class="step"><span class="lab">Skaitmenų suma</span><span class="val">1+9+9+0+0+5+1+7 = 32</span></div>
    <div class="step"><span class="lab">Daugiau nei 24?</span><span class="val">3 + 2 = 5</span></div>
    <div class="res"><span class="rune gold g">ᚱ</span><div><b>Raidho</b><i>5-oji runa · kelionė</i></div></div>
  </div>
  <div class="grow"></div>{foot}
</div>""", extra="""
.calc{position:relative;z-index:1;margin-top:54px;width:860px;border-radius:28px;border:1.5px solid rgba(212,175,55,.45);background:rgba(13,5,32,.55);
  box-shadow:0 0 90px rgba(124,58,237,.35);padding:14px 44px 0;overflow:hidden}
.step{display:flex;justify-content:space-between;align-items:center;padding:25px 0;border-bottom:1px solid rgba(167,139,250,.22)}
.lab{font-size:31px;color:#B9AEDD;font-weight:400}
.val{font-size:38px;color:#F3E8FF;font-weight:600;letter-spacing:.02em}
.res{display:flex;align-items:center;justify-content:center;gap:40px;margin:0 -44px;padding:34px 0 38px;background:radial-gradient(ellipse 70% 100% at 50% 50%,rgba(212,175,55,.22),transparent 75%)}
.res .g{font-size:150px;line-height:1;filter:drop-shadow(0 0 20px rgba(233,196,106,.6))}
.res div{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.res b{font-family:'Cinzel',serif;font-size:70px;font-weight:700;color:#fff;letter-spacing:.06em;text-transform:uppercase}
.res i{font-family:'EB Garamond',serif;font-size:42px;color:#E9C46A}
""")

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, html in P.items():
        f = WORK / f"post-{name}.html"; f.write_text(html, encoding="utf-8")
        pg = b.new_page(viewport={"width": 1080, "height": 1350})
        pg.goto(f.as_uri(), wait_until="networkidle"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(300)
        gap = pg.evaluate("Math.round(document.querySelector('.grow').getBoundingClientRect().height)")
        pg.screenshot(path=str(OUT / "irasai" / f"{name}.png"), clip={"x": 0, "y": 0, "width": 1080, "height": 1350}); pg.close()
        print(name, f"tarpas {gap}px")
    b.close()

for n, f in [("11-jera", "12-jera"), ("13-ansuz", "04-ansuz"), ("14-raidho", "05-raidho"), ("15-kenaz", "06-kenaz")]:
    shutil.copyfile(OUT / "runu-korteles" / f"{f}.png", OUT / "irasai" / f"{n}.png")
