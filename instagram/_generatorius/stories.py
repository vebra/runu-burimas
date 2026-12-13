# -*- coding: utf-8 -*-
"""Istorijos (1080x1920) – po vieną kiekvienam „highlight"."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

src = Path(__file__).with_name("build.py").read_text(encoding="utf-8")
ns = {"__file__": str(Path(__file__).with_name("build.py"))}
exec(src[:src.index("pages = {}")], ns)
page, stars, DIVIDER, LOGO, WHEEL, KUCIOS, OUT, WORK = (ns[k] for k in ("page", "stars", "DIVIDER", "LOGO", "WHEEL", "KUCIOS", "OUT", "WORK"))
(OUT / "stories").mkdir(exist_ok=True)

EXTRA = """
.story{position:relative;width:1080px;height:1920px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:270px 90px 330px;text-align:center;
  background:radial-gradient(ellipse 95% 42% at 50% 40%,rgba(124,58,237,.42),transparent 72%),
             radial-gradient(ellipse 80% 24% at 50% 100%,rgba(212,175,55,.16),transparent 70%),
             linear-gradient(180deg,#150B28 0%,#0B0616 55%,#07040F 100%)}
.list{display:flex;flex-direction:column;gap:20px;margin-top:60px;width:820px;position:relative;z-index:1}
.row{display:flex;align-items:center;gap:26px;padding:22px 34px;border-radius:22px;border:1.5px solid rgba(212,175,55,.35);background:rgba(13,5,32,.55);
  font-size:38px;font-weight:500;color:#F3E8FF;text-align:left}
.row .rune{font-size:48px;line-height:1;color:#E9C46A;width:52px;text-align:center;flex:none}
.row small{margin-left:auto;font-family:'Cinzel',serif;font-size:22px;letter-spacing:.14em;color:#E9C46A;border:1px solid rgba(212,175,55,.6);border-radius:999px;padding:5px 14px;flex:none}
.cta{margin-top:70px;font-family:'Cinzel',serif;font-weight:700;font-size:40px;letter-spacing:.2em;color:#1A0A36;padding:26px 60px;border-radius:999px;
  background:linear-gradient(180deg,#F8E7A8,#D4AF37 60%,#B8860B);box-shadow:0 0 60px rgba(212,175,55,.45);position:relative;z-index:1}
"""

def story(seed, inner):
    return page(f'<div class="story"><div class="stars" style="box-shadow:{stars(seed, 1080, 1920, 120)}"></div>{inner}</div>', 1080, 1920, EXTRA)

def rows(items):
    return '<div class="list">' + "".join(
        f'<div class="row"><span class="rune">{r}</span>{t}{"<small>PREMIUM</small>" if p else ""}</div>' for r, t, p in items) + "</div>"

S = {}
S["1-burimai"] = story(301, f"""
  <div class="eyebrow">Runes.lt</div>
  <div class="title" style="font-size:112px;margin-top:26px">8 būrimo<br>būdai</div>
  {rows([("ᛃ", "Kasdienė runa", 0), ("ᛈ", "Taip ar ne?", 0), ("ᚦ", "Trijų runų būrimas", 0), ("ᚷ", "5 runų kryžius", 1),
         ("ᚱ", "7 runų gyvenimo žemėlapis", 1), ("ᚹ", "Meilės būrimas", 1), ("ᛉ", "Keltų kryžius · 10 runų", 1), ("ᛊ", "12 runų metams", 1)])}
""")
S["2-runos"] = story(302, f"""
  <div class="eyebrow">Elder Futhark</div>
  <div class="title" style="font-size:150px;margin-top:20px">24 runos</div>
  <div style="margin-top:60px;position:relative;z-index:1;border-radius:50%;padding:7px;background:linear-gradient(135deg,#F8E7A8,#B8860B 50%,#E9C46A);box-shadow:0 0 110px rgba(212,175,55,.4)">
    <img src="{WHEEL}" style="width:720px;height:720px;display:block;border-radius:50%"></div>
  <div class="body" style="margin-top:60px;font-size:44px">Kiekvienos runos reikšmė –<br><span style="color:#E9C46A;font-weight:600">runų bibliotekoje</span></div>
  <div class="cta">RUNES.LT</div>
""")
months = ["Sausis", "Vasaris", "Kovas", "Balandis", "Gegužė", "Birželis", "Liepa", "Rugpjūtis", "Rugsėjis", "Spalis", "Lapkritis", "Gruodis"]
tiles = "".join(f'<div class="tile{" on" if i == 0 else ""}"><span class="q">{"ᛃ" if i == 0 else "?"}</span><span class="m">{m}</span></div>' for i, m in enumerate(months))
S["3-metu-runos"] = page(f"""<div class="story"><div class="stars" style="box-shadow:{stars(303, 1080, 1920, 120)}"></div>
  <div class="eyebrow">Naujiems metams</div>
  <div class="title" style="font-size:140px;margin-top:20px">12 runų</div>
  <div class="sub" style="font-size:70px;margin-top:4px">2027-iesiems</div>
  <div class="grid">{tiles}</div>
  <div class="body" style="margin-top:60px;font-size:42px">Po vieną runą kiekvienam mėnesiui.<br><span style="color:#E9C46A;font-weight:600">Sausio runa – nemokamai.</span></div>
  <div class="cta" style="font-size:32px;letter-spacing:.14em">RUNES.LT/METU-RUNOS</div></div>""", 1080, 1920, EXTRA + """
.grid{display:grid;grid-template-columns:repeat(3,270px);gap:20px;margin-top:50px;position:relative;z-index:1}
.tile{height:152px;border-radius:22px;border:1.5px solid rgba(167,139,250,.3);background:rgba(13,5,32,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.tile .q{font-family:'Cinzel','Noto Sans Runic',serif;font-size:66px;line-height:1.1;color:rgba(196,181,253,.4);font-weight:500}
.tile .m{font-family:'Cinzel',serif;font-weight:600;font-size:25px;letter-spacing:.12em;text-transform:uppercase;color:#B9AEDD}
.tile.on{border-color:#D4AF37;background:radial-gradient(circle at 50% 35%,rgba(212,175,55,.3),rgba(13,5,32,.6) 75%);box-shadow:0 0 50px rgba(212,175,55,.45)}
.tile.on .q{font-family:'Noto Sans Runic';font-size:112px;line-height:.66;color:#F8E7A8;filter:drop-shadow(0 0 12px rgba(233,196,106,.8))}
.tile.on .m{color:#F8E7A8}
""")
S["4-kucios"] = story(304, f"""
  <div class="eyebrow">Tik tris dienas per metus</div>
  <div style="margin-top:50px;position:relative;z-index:1;border-radius:28px;padding:5px;background:linear-gradient(135deg,#F8E7A8,#B8860B 50%,#E9C46A);box-shadow:0 0 100px rgba(212,175,55,.35)">
    <img src="{KUCIOS}" style="width:860px;height:860px;display:block;border-radius:24px"></div>
  <div class="title gold" style="font-size:84px;margin-top:56px;letter-spacing:.05em;background:linear-gradient(180deg,#F8E7A8 0%,#E9C46A 35%,#D4AF37 65%,#B8860B 100%);-webkit-background-clip:text">Gruodžio 24–26 d.</div>
  <div class="body" style="margin-top:30px;font-size:44px">Trys runos: ką <b style="color:#E9C46A">palikti</b>,<br>ką <b style="color:#E9C46A">pasiimti</b>, ko <b style="color:#E9C46A">laukti</b></div>
""")
S["5-premium"] = story(305, f"""
  <div class="eyebrow">Narystė</div>
  <div class="title gold" style="font-size:150px;margin-top:20px;background:linear-gradient(180deg,#F8E7A8 0%,#E9C46A 35%,#D4AF37 65%,#B8860B 100%);-webkit-background-clip:text">Premium</div>
  <div class="sub" style="font-size:54px;margin-top:8px">Ką atrakina?</div>
  {rows([("ᛈ", "Neriboti Taip/Ne ir Trijų runų būrimai", 0), ("ᚷ", "5 runų kryžius ir 7 runų žemėlapis", 0), ("ᚹ", "Meilės būrimas", 0),
         ("ᛉ", "Keltų kryžius – 10 runų", 0), ("ᛊ", "12 runų metams – visi mėnesiai", 0), ("ᚨ", "AI interpretacija kiekvienam būrimui", 0),
         ("ᛚ", "Runų dienoraštis ir pilna istorija", 0)])}
  <div class="cta" style="font-size:34px;letter-spacing:.14em">RUNES.LT/PREMIUM</div>
""")
S["6-apie"] = story(306, f"""
  <div class="eyebrow">Kas mes?</div>
  <div style="margin-top:56px;position:relative;z-index:1">
    <div style="position:absolute;inset:-50px;border-radius:50%;background:radial-gradient(circle,rgba(212,175,55,.35),transparent 68%)"></div>
    <img src="{LOGO}" style="position:relative;width:500px;height:500px;display:block"></div>
  <div class="title" style="font-size:112px;margin-top:60px">Runų Būrimas</div>
  <div class="sub" style="font-size:54px;margin-top:20px">Senovės runų išmintis – lietuviškai</div>
  <div style="margin-top:44px">{DIVIDER}</div>
  <div class="body" style="margin-top:44px;font-size:42px">Elder Futhark būrimai internetu:<br>kasdienė runa, būrimai, runų reikšmės<br>ir asmeninis runų dienoraštis.</div>
  <div class="cta">RUNES.LT</div>
""")

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, html in S.items():
        f = WORK / f"story-{name}.html"; f.write_text(html, encoding="utf-8")
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto(f.as_uri(), wait_until="networkidle"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(300)
        over = pg.evaluate("(()=>{const s=document.querySelector('.story');return s.scrollHeight-s.clientHeight})()")
        pg.screenshot(path=str(OUT / "stories" / f"{name}.png"), clip={"x": 0, "y": 0, "width": 1080, "height": 1920}); pg.close()
        print(name, "ok" if over <= 0 else f"PERSIPILDO {over}px")
    b.close()
