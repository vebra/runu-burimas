# -*- coding: utf-8 -*-
"""Instagram paketo generatorius: HTML -> PNG (Playwright)."""
import random
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

PROJECT = Path(sys.argv[1])
OUT = Path(sys.argv[2])
WORK = Path(__file__).parent / "html"
WORK.mkdir(exist_ok=True)
for sub in ("irasai", "runu-korteles", "highlights"):
    (OUT / sub).mkdir(parents=True, exist_ok=True)

LOGO = (PROJECT / "public/icons/icon-512x512.png").as_uri()
WHEEL = (PROJECT / "src/assets/elder-futhark-ratas-kvadratas-1024.webp").as_uri()
KUCIOS = (PROJECT / "src/assets/kuciu-burimas-1024.webp").as_uri()

# (nr, pavadinimas, simbolis, reikšmė, raktažodžiai, tiesi, apversta|None)
RUNES = [
    (1, "Fehu", "ᚠ", "Turtas ir gausa", ["Turtas", "Energija", "Sėkmė", "Nauja pradžia"],
     "Materialinė gerovė ir naujos pradžios. Metas investuoti, kurti ir augti.",
     "Finansiniai sunkumai ar energijos stygius – su pinigais elkis atsargiai."),
    (2, "Uruz", "ᚢ", "Laukinė jėga", ["Jėga", "Sveikata", "Drąsa", "Ištvermė"],
     "Fizinė jėga, sveikata ir naujos galimybės. Pasitikėk savo vidinėmis galiomis.",
     "Silpnumas ar praleistos galimybės – metas atsistatyti."),
    (3, "Thurisaz", "ᚦ", "Erškėtis ir apsauga", ["Apsauga", "Iššūkis", "Katalizatorius", "Ribos"],
     "Gynybinė jėga ir virsmas per iššūkius. Metas nubrėžti aiškias ribas.",
     "Pažeidžiamumas ir vidinis konfliktas – saugok savo ribas."),
    (4, "Ansuz", "ᚨ", "Žinia ir išmintis", ["Išmintis", "Bendravimas", "Įkvėpimas", "Ženklai"],
     "Įkvėpimas, išmintis ir svarbios žinios. Įsiklausyk į ženklus ir vidinį balsą.",
     "Nesusikalbėjimas ir nepastebėti ženklai – sunku išreikšti mintis."),
    (5, "Raidho", "ᚱ", "Kelionė", ["Kelionė", "Judėjimas", "Ritmas", "Pažanga"],
     "Gyvenimo kelias ir judėjimas teisinga kryptimi. Ritmas, tvarka ir pažanga tikslo link.",
     "Užstrigimas ar klaidinga kryptis – kelionei dar ne laikas."),
    (6, "Kenaz", "ᚲ", "Deglas ir šviesa", ["Ugnis", "Žinojimas", "Kūrybiškumas", "Virsmas"],
     "Vidinė ugnis, kūrybiškumas ir aiškumas. Šviesa, nušviečianti tamsias situacijas.",
     "Kūrybinis štilis ir perdegimas – vidinė ugnis prigesusi."),
    (7, "Gebo", "ᚷ", "Dovana", ["Dovana", "Partnerystė", "Mainai", "Harmonija"],
     "Dovanos, mainai ir partnerystė. Pusiausvyra tarp davimo ir gavimo.", None),
    (8, "Wunjo", "ᚹ", "Džiaugsmas", ["Džiaugsmas", "Laimė", "Harmonija", "Pasitenkinimas"],
     "Džiaugsmas, harmonija ir sėkmė. Palankus metas – džiaukis dabartimi.",
     "Liūdesys ir atidėta sėkmė – džiaugsmą rasti sunkiau."),
    (9, "Hagalaz", "ᚺ", "Kruša", ["Pokyčiai", "Sukrėtimas", "Virsmas", "Išbandymas"],
     "Netikėti sukrėtimai, vedantys į naują pradžią. Priimk pokyčius kaip galimybę augti.", None),
    (10, "Nauthiz", "ᚾ", "Būtinybė", ["Poreikis", "Vargas", "Ištvermė", "Atsparumas"],
     "Apribojimai ir iššūkiai, kurie augina. Ištvermė padeda suprasti tikruosius poreikius.",
     "Neviltis ir neišmoktos pamokos – jos kartojasi, kol jų vengi."),
    (11, "Isa", "ᛁ", "Ledas", ["Ledas", "Sustingimas", "Laukimas", "Susikaupimas"],
     "Sustojimas ir laukimas. Metas ramybei ir apmąstymams – sąstingis laikinas.", None),
    (12, "Jera", "ᛃ", "Metai ir derlius", ["Derlius", "Ciklai", "Kantrybė", "Rezultatai"],
     "Derlius už įdėtą darbą ir natūralūs ciklai. Viskas ateina savo laiku.", None),
    (13, "Eihwaz", "ᛇ", "Kukmedis", ["Kukmedis", "Ištvermė", "Apsauga", "Virsmas"],
     "Ištvermė, apsauga ir jungtis tarp pasaulių. Pabaiga, iš kurios gimsta nauja pradžia.", None),
    (14, "Perthro", "ᛈ", "Paslaptis ir likimas", ["Paslaptis", "Likimas", "Intuicija", "Nežinomybė"],
     "Paslaptys ir likimo žaismas. Priimk tai, ko negali valdyti, ir pasitikėk intuicija.",
     "Paslėpti motyvai ir nežinomybės baimė – intuicija prislopusi."),
    (15, "Algiz", "ᛉ", "Apsauga", ["Apsauga", "Gynyba", "Dvasinis ryšys", "Budrumas"],
     "Dvasinė apsauga ir ryšys su aukštesnėmis jėgomis. Būk budrus.",
     "Pažeidžiamumas ir aplaidumas – apsauga susilpnėjusi."),
    (16, "Sowilo", "ᛊ", "Saulė", ["Saulė", "Pergalė", "Sėkmė", "Energija"],
     "Sėkmė, pergalė ir aiškumas. Gyvybinė jėga, šviesa ir tiesa – spindėk.", None),
    (17, "Tiwaz", "ᛏ", "Teisingumas ir pergalė", ["Pergalė", "Teisingumas", "Drąsa", "Garbė"],
     "Teisingumas, drąsa ir pergalė. Pasiaukojimas didesniam tikslui ir savitvarda.",
     "Neteisybė ir susilpnėjusi valia – kova gali būti pralaimėta."),
    (18, "Berkano", "ᛒ", "Beržas", ["Augimas", "Gimimas", "Motinystė", "Atsinaujinimas"],
     "Naujos pradžios, augimas ir motiniškas rūpestis. Atsinaujinimo ir kūrybos metas.",
     "Sąstingis ir sunkus augimas – trūksta rūpesčio."),
    (19, "Ehwaz", "ᛖ", "Žirgas", ["Žirgas", "Judėjimas", "Partnerystė", "Pasitikėjimas"],
     "Partnerystė, ištikimybė ir judėjimas pirmyn. Pažanga pasiekiama drauge.",
     "Nesutarimai ir pasitikėjimo stoka – judėjimas sulėtėjęs."),
    (20, "Mannaz", "ᛗ", "Žmogus", ["Žmogus", "Bendruomenė", "Savęs pažinimas", "Protas"],
     "Žmogiškumas, savęs pažinimas ir bendruomenė. Tavo vieta tarp kitų.",
     "Vienišumas ir atitolimas nuo savęs bei aplinkinių."),
    (21, "Laguz", "ᛚ", "Vanduo", ["Vanduo", "Intuicija", "Emocijos", "Tėkmė"],
     "Intuicija, jausmai ir pasąmonė. Plauk su gyvenimo tėkme, įsiklausyk į sapnus.",
     "Emocinis chaosas ir priešinimasis tėkmei."),
    (22, "Ingwaz", "ᛜ", "Vaisingumas", ["Vaisingumas", "Potencialas", "Užbaigimas", "Nauja pradžia"],
     "Bręstanti vidinė energija ir išsiskleidžiantis potencialas. Vieno ciklo pabaiga – kito pradžia.", None),
    (23, "Dagaz", "ᛞ", "Aušra", ["Diena", "Proveržis", "Virsmas", "Aiškumas"],
     "Proveržis ir aiškumas. Perėjimas iš tamsos į šviesą, naujas požiūris.", None),
    (24, "Othala", "ᛟ", "Paveldas", ["Paveldas", "Šeima", "Tradicijos", "Šaknys"],
     "Šeimos vertybės, tradicijos ir šaknys. Materialus ir dvasinis paveldas.",
     "Šeimos nesutarimai ir atitolimas nuo savo šaknų."),
]


def stars(seed, w, h, n=70):
    rnd = random.Random(seed)
    parts = []
    for _ in range(n):
        x, y = rnd.randint(50, w - 50), rnd.randint(50, h - 50)
        a = rnd.choice([0.25, 0.35, 0.5, 0.7])
        s = rnd.choice([0, 0, 1])
        gold = rnd.random() < 0.3
        col = f"rgba(233,196,106,{a})" if gold else f"rgba(221,214,254,{a})"
        parts.append(f"{x}px {y}px 0 {s}px {col}")
    return ",".join(parts)


FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400..900'
         '&family=EB+Garamond:ital,wght@1,400..600&family=Inter:wght@300..700'
         '&family=Noto+Sans+Runic&display=block">')

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#07040F}
body{color:#fff;font-family:'Inter','Noto Sans Runic',sans-serif;-webkit-font-smoothing:antialiased}
.post{position:relative;width:1080px;height:1350px;overflow:hidden;display:flex;flex-direction:column;align-items:center;
  padding:104px 100px 96px;text-align:center;
  background:radial-gradient(ellipse 85% 50% at 50% 36%,rgba(124,58,237,.34),transparent 72%),
             radial-gradient(ellipse 70% 30% at 50% 104%,rgba(212,175,55,.16),transparent 70%),
             linear-gradient(180deg,#150B28 0%,#0B0616 55%,#07040F 100%)}
.post.amethyst{background:radial-gradient(ellipse 80% 46% at 50% 33%,rgba(168,85,247,.50),transparent 72%),
             radial-gradient(ellipse 70% 30% at 50% 104%,rgba(212,175,55,.18),transparent 70%),
             linear-gradient(180deg,#2A0F52 0%,#1A0A36 50%,#0D0520 100%)}
.stars{position:absolute;left:0;top:0;width:2px;height:2px;border-radius:50%}
.frame{position:absolute;inset:38px;border:1.5px solid rgba(212,175,55,.6);border-radius:4px;pointer-events:none}
.frame::after{content:'';position:absolute;inset:11px;border:1px solid rgba(212,175,55,.22);border-radius:2px}
.corner{position:absolute;width:18px;height:18px;background:#D4AF37;transform:rotate(45deg);box-shadow:0 0 18px rgba(212,175,55,.8)}
.c1{left:29px;top:29px}.c2{right:29px;top:29px}.c3{left:29px;bottom:29px}.c4{right:29px;bottom:29px}
.eyebrow{font-family:'Cinzel',serif;font-weight:600;font-size:27px;letter-spacing:.34em;color:#E9C46A;text-transform:uppercase;
  position:relative;z-index:1;white-space:nowrap}
.title{font-family:'Cinzel','Noto Sans Runic',serif;font-weight:700;line-height:1.06;letter-spacing:.02em;position:relative;z-index:1;
  background:linear-gradient(180deg,#FFFFFF 20%,#E9D5FF 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gold{background:linear-gradient(180deg,#F8E7A8 0%,#E9C46A 35%,#D4AF37 65%,#B8860B 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{font-family:'EB Garamond',serif;font-style:italic;font-weight:400;color:#E9C46A;position:relative;z-index:1}
.body{font-size:36px;line-height:1.45;color:#E5E0F5;font-weight:400;position:relative;z-index:1;text-wrap:balance}
.grow{flex:1}
.footer{display:flex;align-items:center;gap:26px;font-family:'Cinzel',serif;font-weight:600;font-size:30px;letter-spacing:.3em;color:#E9C46A;
  position:relative;z-index:1;white-space:nowrap}
.footer i{display:block;width:110px;height:1.5px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.8))}
.footer i:last-child{transform:scaleX(-1)}
.divider{display:flex;align-items:center;gap:18px;position:relative;z-index:1}
.divider i{display:block;width:150px;height:1.5px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.75))}
.divider i:last-child{transform:scaleX(-1)}
.divider b{width:12px;height:12px;background:#D4AF37;transform:rotate(45deg)}
.rune{font-family:'Noto Sans Runic',sans-serif;font-weight:400}
"""


def page(body, w=1080, h=1350, extra=""):
    return (f'<!doctype html><html lang="lt"><head><meta charset="utf-8">{FONTS}'
            f'<style>{CSS}{extra}</style></head><body style="width:{w}px;height:{h}px">{body}</body></html>')


def chrome(seed, footer="RUNES.LT"):
    """Bendri puošybos elementai: žvaigždės, rėmelis, kampai."""
    return (f'<div class="stars" style="box-shadow:{stars(seed, 1080, 1350)}"></div>'
            '<div class="frame"></div><b class="corner c1"></b><b class="corner c2"></b>'
            '<b class="corner c3"></b><b class="corner c4"></b>'), f'<div class="footer"><i></i>{footer}<i></i></div>'


DIVIDER = '<div class="divider"><i></i><b></b><i></i></div>'
# Noto Sans Runic šiuos tris simbolius piešia gerokai mažesnius – padidiname
GLYPH_SCALE = {"ᚲ": 1.55, "ᛃ": 1.6, "ᛜ": 1.7}

pages = {}  # išvesties kelias -> (html, w, h)

# ---------- 1. Prisistatymas ----------
deco, foot = chrome(1)
pages["irasai/01-sveiki.png"] = (page(f"""
<div class="post">{deco}
  <div class="eyebrow">Elder Futhark · 24 runos</div>
  <div style="margin-top:56px;position:relative;z-index:1">
    <div style="position:absolute;inset:-40px;border-radius:50%;background:radial-gradient(circle,rgba(212,175,55,.35),transparent 68%)"></div>
    <img src="{LOGO}" style="position:relative;width:520px;height:520px;display:block">
  </div>
  <div class="title" style="font-size:108px;margin-top:54px">Runų Būrimas</div>
  <div class="sub" style="font-size:48px;margin-top:22px">Senovės runų išmintis – lietuviškai</div>
  <div style="margin-top:38px">{DIVIDER}</div>
  <div class="body" style="margin-top:34px;font-size:34px;letter-spacing:.02em">Kasdienė runa&ensp;·&ensp;Būrimai&ensp;·&ensp;Runų reikšmės</div>
  <div class="grow"></div>{foot}
</div>"""), 1080, 1350)

# ---------- 2. Elder Futhark ----------
deco, foot = chrome(2)
pages["irasai/03-elder-futhark.png"] = (page(f"""
<div class="post" style="padding-top:96px">{deco}
  <div class="eyebrow">Kas yra</div>
  <div class="title" style="font-size:98px;margin-top:18px">Elder Futhark?</div>
  <div style="margin-top:44px;position:relative;z-index:1;border-radius:50%;padding:6px;
       background:linear-gradient(135deg,#F8E7A8,#B8860B 50%,#E9C46A);box-shadow:0 0 90px rgba(212,175,55,.35)">
    <img src="{WHEEL}" style="width:640px;height:640px;display:block;border-radius:50%;object-fit:cover">
  </div>
  <div class="body" style="margin-top:46px;font-size:38px">Seniausia žinoma runų abėcėlė:<br><span style="color:#E9C46A;font-weight:600">24 simboliai</span>, naudoti II–VIII a.<br>rašymui ir būrimui.</div>
  <div class="grow"></div>{foot}
</div>"""), 1080, 1350)


# ---------- Runų kortelės ----------
def rune_card(nr, name, sym, meaning, kws, upright, _rev):
    deco, foot = chrome(100 + nr)
    chips = "".join(f'<span class="chip">{k}</span>' for k in kws)
    name_size = 112 if len(name) <= 7 else 100
    return page(f"""
<div class="post amethyst">{deco}
  <div class="eyebrow">Runų biblioteka&ensp;·&ensp;{nr} / 24</div>
  <div class="medal"><div class="ring"></div><span class="rune glyph gold" style="font-size:{int(270 * GLYPH_SCALE.get(sym, 1))}px">{sym}</span></div>
  <div class="title" style="font-size:{name_size}px;margin-top:40px;letter-spacing:.08em">{name.upper()}</div>
  <div class="sub" style="font-size:48px;margin-top:14px">{meaning}</div>
  <div style="margin-top:30px">{DIVIDER}</div>
  <div class="chips">{chips}</div>
  <div class="body" style="margin-top:34px;font-size:35px;max-width:800px">{upright}</div>
  <div class="grow"></div>{foot}
</div>""", extra="""
.medal{position:relative;z-index:1;margin-top:44px;width:440px;height:440px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 50% 38%,#2B1552 0%,#150A2B 62%,#0C0519 100%);
  box-shadow:0 0 0 2px rgba(212,175,55,.85),0 0 0 14px rgba(13,5,32,.85),0 0 0 15.5px rgba(212,175,55,.4),0 0 110px rgba(212,175,55,.4),inset 0 0 70px rgba(124,58,237,.45)}
.glyph{line-height:1;filter:drop-shadow(0 0 26px rgba(233,196,106,.65))}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 12px;margin-top:32px;width:900px;margin-left:-10px;margin-right:-10px;position:relative;z-index:1}
.chip{font-size:26px;font-weight:500;letter-spacing:.03em;color:#F3E8FF;padding:10px 21px;white-space:nowrap;border-radius:999px;
  border:1.5px solid rgba(212,175,55,.5);background:rgba(13,5,32,.45)}
""")


for r in RUNES:
    pages[f"runu-korteles/{r[0]:02d}-{r[1].lower()}.png"] = (rune_card(*r), 1080, 1350)

# ---------- Taip ar ne ----------
deco, foot = chrome(4, "RUNES.LT/TAIP-NE")
yn = [("ᛊ", "Taip", "#4ADE80", "rgba(34,197,94,.55)"), ("ᛈ", "Galbūt", "#FBBF24", "rgba(245,158,11,.55)"),
      ("ᛁ", "Ne", "#F87171", "rgba(239,68,68,.55)")]
stones = "".join(f"""<div class="stone" style="border-color:{glow};box-shadow:0 0 60px {glow.replace('.55', '.28')},inset 0 0 50px rgba(0,0,0,.5)">
  <span class="rune" style="font-size:150px;line-height:1;color:{c};filter:drop-shadow(0 0 20px {glow})">{s}</span>
  <span style="font-family:'Cinzel',serif;font-weight:700;font-size:36px;letter-spacing:.12em;color:{c};margin-top:26px">{t.upper()}</span></div>"""
                 for s, t, c, glow in yn)
pages["irasai/04-taip-ar-ne.png"] = (page(f"""
<div class="post">{deco}
  <div class="eyebrow">Greitas būrimas</div>
  <div class="title" style="font-size:150px;margin-top:70px">Taip<br><span class="gold" style="font-size:76px;font-style:italic;font-family:'EB Garamond',serif;font-weight:400">ar</span> ne?</div>
  <div style="display:flex;gap:30px;margin-top:76px;position:relative;z-index:1">{stones}</div>
  <div class="body" style="margin-top:72px;font-size:42px">Užduok klausimą.<br>Ištrauk <span style="color:#E9C46A;font-weight:600">vieną runą</span>.</div>
  <div class="grow"></div>{foot}
</div>""", extra="""
.stone{width:262px;height:340px;border-radius:120px 120px 110px 110px / 130px 130px 110px 110px;border:2px solid;display:flex;flex-direction:column;
  align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#2A2140,#120B22 70%)}
"""), 1080, 1350)

# ---------- Vardas runomis ----------
deco, foot = chrome(6, "RUNES.LT/KONVERTERIS")
word = [("L", "ᛚ"), ("I", "ᛁ"), ("E", "ᛖ"), ("T", "ᛏ"), ("U", "ᚢ"), ("V", "ᚹ"), ("A", "ᚨ")]
cols = "".join(f'<div class="col"><span class="rune gold r">{r}</span><span class="l">{l}</span></div>' for l, r in word)
pages["irasai/06-vardas-runomis.png"] = (page(f"""
<div class="post">{deco}
  <div class="eyebrow">Runų konverteris</div>
  <div class="title" style="font-size:104px;margin-top:62px">Tavo vardas<br>runomis</div>
  <div class="word">{cols}</div>
  <div style="margin-top:56px">{DIVIDER}</div>
  <div class="names">
    <div><span class="n">Austėja</span><span class="rune gold nr">ᚨᚢᛊᛏᛖᛃᚨ</span></div>
    <div><span class="n">Jonas</span><span class="rune gold nr">ᛃᛟᚾᚨᛊ</span></div>
  </div>
  <div class="body" style="margin-top:52px;font-size:40px">O kaip atrodo <span style="color:#E9C46A;font-weight:600">tavasis</span>?</div>
  <div class="grow"></div>{foot}
</div>""", extra="""
.word{display:flex;gap:10px;margin-top:70px;position:relative;z-index:1;padding:44px 40px 36px;border-radius:28px;
  border:1.5px solid rgba(212,175,55,.45);background:rgba(13,5,32,.5);box-shadow:0 0 90px rgba(124,58,237,.35)}
.col{width:112px;display:flex;flex-direction:column;align-items:center}
.col .r{font-size:128px;line-height:1.05;filter:drop-shadow(0 0 16px rgba(233,196,106,.5))}
.col .l{font-family:'Cinzel',serif;font-weight:600;font-size:34px;color:#C4B5FD;margin-top:20px;letter-spacing:.05em}
.names{display:flex;flex-direction:column;gap:20px;margin-top:50px;position:relative;z-index:1}
.names div{display:flex;align-items:center;justify-content:center;gap:34px}
.names .n{font-family:'Cinzel',serif;font-weight:500;font-size:40px;letter-spacing:.14em;text-transform:uppercase;color:#E5E0F5;width:300px;text-align:right}
.names .nr{font-size:54px;letter-spacing:.06em;width:400px;text-align:left}
"""), 1080, 1350)

# ---------- 12 runų metams ----------
deco, foot = chrome(7, "RUNES.LT/METU-RUNOS")
months = ["Sausis", "Vasaris", "Kovas", "Balandis", "Gegužė", "Birželis", "Liepa", "Rugpjūtis", "Rugsėjis", "Spalis", "Lapkritis", "Gruodis"]
tiles = "".join(
    f'<div class="tile{" on" if i == 0 else ""}"><span class="q">{"ᛃ" if i == 0 else "?"}</span><span class="m">{m}</span></div>'
    for i, m in enumerate(months))
pages["irasai/07-12-runu-metams.png"] = (page(f"""
<div class="post">{deco}
  <div class="eyebrow">Naujiems metams</div>
  <div class="title" style="font-size:132px;margin-top:44px">12 runų</div>
  <div class="sub" style="font-size:58px;margin-top:6px">2027-iesiems</div>
  <div class="grid">{tiles}</div>
  <div class="body" style="margin-top:46px;font-size:37px">Po vieną runą kiekvienam mėnesiui.<br><span style="color:#E9C46A;font-weight:600">Sausio runa – nemokamai.</span></div>
  <div class="grow"></div>{foot}
</div>""", extra="""
.grid{display:grid;grid-template-columns:repeat(4,196px);gap:20px;margin-top:48px;position:relative;z-index:1}
.tile{height:172px;border-radius:22px;border:1.5px solid rgba(167,139,250,.3);background:rgba(13,5,32,.55);display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:6px}
.tile .q{font-family:'Cinzel','Noto Sans Runic',serif;font-size:66px;line-height:1.1;color:rgba(196,181,253,.4);font-weight:500}
.tile .m{font-family:'Cinzel',serif;font-weight:600;font-size:22px;letter-spacing:.12em;text-transform:uppercase;color:#B9AEDD}
.tile.on{border-color:#D4AF37;background:radial-gradient(circle at 50% 35%,rgba(212,175,55,.3),rgba(13,5,32,.6) 75%);box-shadow:0 0 50px rgba(212,175,55,.45)}
.tile.on .q{font-family:'Noto Sans Runic';font-size:112px;line-height:.66;color:#F8E7A8;filter:drop-shadow(0 0 12px rgba(233,196,106,.8))}
.tile.on .m{color:#F8E7A8}
"""), 1080, 1350)

# ---------- Kūčių būrimas ----------
pages["irasai/09-kuciu-burimas.png"] = (page(f"""
<div class="post" style="padding:0;background:#0B0616">
  <img src="{KUCIOS}" style="width:1080px;height:1080px;display:block">
  <div style="position:absolute;left:0;right:0;top:960px;height:130px;background:linear-gradient(180deg,transparent,#0B0616)"></div>
  <div style="position:absolute;left:0;right:0;top:1080px;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
       background:radial-gradient(ellipse 70% 90% at 50% 60%,rgba(124,58,237,.3),transparent 75%),#0B0616;border-top:1.5px solid rgba(212,175,55,.6)">
    <div class="title gold" style="font-size:76px;letter-spacing:.06em;background:linear-gradient(180deg,#F8E7A8 0%,#E9C46A 35%,#D4AF37 65%,#B8860B 100%);-webkit-background-clip:text">Gruodžio 24–26 d.</div>
    <div class="sub" style="font-size:40px;margin-top:14px;color:#F3E8FF">Trys runos: ką palikti, ką pasiimti, ko laukti</div>
  </div>
</div>"""), 1080, 1350)

# ---------- Highlights viršeliai ----------
HL = [("burimai", "ᛈ"), ("runos", "ᚠ"), ("metu-runos", "ᛃ"), ("kucios", "ᛉ"), ("premium", "ᛟ"), ("apie", "ᚨ")]
for i, (slug, sym) in enumerate(HL, 1):
    pages[f"highlights/{i}-{slug}.png"] = (page(f"""
<div style="position:relative;width:1080px;height:1920px;display:flex;align-items:center;justify-content:center;overflow:hidden;
  background:radial-gradient(ellipse 90% 45% at 50% 50%,rgba(124,58,237,.5),transparent 72%),linear-gradient(180deg,#150B28,#0B0616 55%,#07040F)">
  <div class="stars" style="box-shadow:{stars(200 + i, 1080, 1920, 110)}"></div>
  <div style="width:460px;height:460px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(circle at 50% 38%,#2B1552 0%,#150A2B 62%,#0C0519 100%);
    box-shadow:0 0 0 3px rgba(212,175,55,.9),0 0 0 18px rgba(13,5,32,.85),0 0 0 20px rgba(212,175,55,.4),0 0 130px rgba(212,175,55,.45),inset 0 0 80px rgba(124,58,237,.45)">
    <span class="rune gold" style="font-size:{int(290 * GLYPH_SCALE.get(sym, 1))}px;line-height:1;filter:drop-shadow(0 0 28px rgba(233,196,106,.7))">{sym}</span>
  </div>
</div>""", w=1080, h=1920), 1080, 1920)

only = sys.argv[3:] if len(sys.argv) > 3 else None
with sync_playwright() as p:
    browser = p.chromium.launch()
    for rel, (html, w, h) in pages.items():
        if only and not any(o in rel for o in only):
            continue
        src = WORK / (rel.replace("/", "__") + ".html")
        src.write_text(html, encoding="utf-8")
        pg = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
        pg.goto(src.as_uri(), wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(250)
        missing = pg.evaluate("['Cinzel','EB Garamond','Inter','Noto Sans Runic'].filter(f=>!document.fonts.check('40px \"'+f+'\"'))")
        over = pg.evaluate("(()=>{const p=document.querySelector('.post');return p? p.scrollHeight-p.clientHeight:0})()")
        gap = pg.evaluate("(()=>{const g=document.querySelector('.grow');return g? Math.round(g.getBoundingClientRect().height):99})()")
        rows = pg.evaluate("(()=>{const c=document.querySelector('.chips');return c? Math.round(c.getBoundingClientRect().height):0})()")
        pg.screenshot(path=str(OUT / rel), clip={"x": 0, "y": 0, "width": w, "height": h})
        pg.close()
        print(rel, "| trūksta šriftų:" if missing else "ok", missing or "", f"| PERSIPILDO {over}px" if over > 0 else "", f"| tarpas {gap}px", f"| chips {rows}px")
    browser.close()

# ---------- Profilio nuotrauka ----------
if not only or "profil" in " ".join(only):
    logo = Image.open(PROJECT / "public/icons/icon-512x512.png").convert("RGBA").resize((1060, 1060), Image.LANCZOS)
    bg = Image.new("RGBA", (1080, 1080), (11, 6, 22, 255))
    bg.alpha_composite(logo, (10, 10))
    bg.convert("RGB").save(OUT / "profilio-nuotrauka.png")
    print("profilio-nuotrauka.png ok")
