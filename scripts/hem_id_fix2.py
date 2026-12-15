
import json
p = "src/hemorrhoids_data.js"
s = open(p, encoding="utf8").read()
R = [
 ('id: "Sembuh setelah operasi"', 'id: "Sembuh habis operasi"'),
 ('id: "Tahapan pengobatan"', 'id: "Urutan cara ngobatin"'),
 ("Di sana saraf nyeri sedikit", "Di sana saraf yang ngerasain sakit sedikit"),
 ("Pengobatan biasanya", "Pengobatan biasanya"),
 ("Pada cara ini, satu atau dua", "Di cara ini, satu atau dua"),
 ("Pada operasi ini, bantalan", "Di operasi ini, bantalan"),
 ("Pada operasi PPH, alat", "Di operasi PPH, alat"),
 ("Pada cara ini, dokter mencari", "Di cara ini, dokter mencari"),
 ("Dokter membuang wasir", "Dokter ngambil wasir"),
 ("dibagi menurut seberapa jauh", "dibagi dari seberapa jauh"),
 ("Alat ini menarik jaringan", "Alat ini narik jaringan"),
 ("Laser atau sinar inframerah juga bisa membuat wasir dalam yang kecil mengecil.", "Laser atau sinar inframerah juga bisa bikin wasir dalam yang kecil jadi kecil."),
]
log = json.load(open("/tmp/hem_id_changes.json"))
for a, b in R:
    if a == b: continue
    n = s.count(a)
    assert n == 1, (n, a)
    s = s.replace(a, b); log.append((a, b))
open(p, "w", encoding="utf8").write(s)
json.dump(log, open("/tmp/hem_id_changes.json", "w"), ensure_ascii=False, indent=1)
print(len(log))
