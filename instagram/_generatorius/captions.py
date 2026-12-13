# -*- coding: utf-8 -*-
import sys, shutil
from pathlib import Path
OUT = Path(sys.argv[1])
src = Path(__file__).with_name("build.py").read_text(encoding="utf-8")
start = src.index("RUNES = ["); end = src.index("def stars")
ns = {}; exec(src[start:end], ns); RUNES = ns["RUNES"]

lines = ["# Runų kortelių aprašymai (24 įrašai)", "",
         "Kiekvienai kortelei iš aplanko `runu-korteles/` – paruoštas aprašymas. Nukopijuok tekstą tarp linijų į Instagram.", ""]
for nr, name, sym, meaning, kws, up, rev in RUNES:
    rev_line = f"🔄 Apversta: {rev[0].lower() + rev[1:]}" if rev else "🔄 Ši runa neturi apverstos padėties – jos reikšmė visada ta pati."
    lines += [f"## {nr}. {name} — `runu-korteles/{nr:02d}-{name.lower()}.png`", "", "```",
              f"{sym} {name.upper()} – {meaning[0].lower() + meaning[1:]}", "",
              up, "",
              "🔑 Raktažodžiai: " + ", ".join(k.lower() for k in kws),
              rev_line, "",
              "Kuri runa šiandien kalba tau? Ištrauk savo dienos runą – nuoroda profilyje.", "",
              f"#runos #elderfuthark #{name.lower()} #runųreikšmės #runųbūrimas", "```", ""]
(OUT / "runu-korteliu-aprasymai.md").write_text("\n".join(lines), encoding="utf-8")

for n, f in [("02-fehu", "01-fehu"), ("05-uruz", "02-uruz"), ("08-thurisaz", "03-thurisaz")]:
    shutil.copyfile(OUT / "runu-korteles" / f"{f}.png", OUT / "irasai" / f"{n}.png")

bio = "ᚱ Elder Futhark runų būrimas lietuviškai\n✨ Kasdienė runa · Taip/Ne · 24 runų reikšmės\n🎄 Kūčių būrimas – gruodžio 24–26 d.\n👇 Ištrauk savo runą"
bio2 = bio.replace("🎄 Kūčių būrimas – gruodžio 24–26 d.", "📅 12 runų 2027-iesiems – sausio runa nemokamai")
bio3 = bio.replace("🎄 Kūčių būrimas – gruodžio 24–26 d.", "🔮 Būrimai su AI interpretacija")
print(len(bio), len(bio2), len(bio3), len("Runų būrimas · Elder Futhark"))
