
import json
p = "src/hemorrhoids_data.js"
s = open(p, encoding="utf8").read()
R = [
 ("Wasir terjadi kalau bantalan ini bengkak", "Wasir muncul kalau bantalan ini bengkak"),
 ("Ini lebih sering terjadi karena", "Ini lebih sering muncul karena"),
 ("sering keluar darah tapi tidak sakit", "sering keluar darah tapi nggak sakit"),
 ("Tingkat I: tidak keluar, tapi bisa berdarah", "Tingkat I: nggak keluar, tapi bisa berdarah"),
 ("tetap di luar dan tidak bisa didorong masuk", "tetap di luar dan nggak bisa didorong masuk"),
 ("darah merah terang setelah buang air besar", "darah merah terang habis buang air besar"),
 ("jadi sebaiknya diperiksa dokter", "jadi lebih baik dicek ke dokter"),
 ("Pengobatan biasanya mulai dari cara sederhana", "Biasanya mulai dari cara yang gampang"),
 ("atau kalau cara lain tidak berhasil", "atau kalau cara lain nggak berhasil"),
 ("Dilakukan di klinik saat kamu sadar", "Dilakuin di klinik, kamu tetap sadar"),
 ("dibiarkan terbuka supaya sembuh sendiri", "dibiarkan terbuka biar sembuh sendiri"),
 ("Cara ini terutama untuk wasir dalam dan biasanya lebih tidak sakit", "Cara ini paling sering buat wasir dalam dan biasanya nggak terlalu sakit"),
 ("Pemulihan setelah operasi", "Sembuh setelah operasi"),
 ("Setelah operasi, sering terasa sakit", "Habis operasi, sering terasa sakit"),
 ("Supaya cepat sembuh:", "Biar cepat sembuh:"),
 ("demam atau badan terasa tidak enak", "demam atau badan terasa nggak enak"),
 ("Kalau darah tidak berhenti", "Kalau darah nggak berhenti"),
 ('recovery: { en: "Recovery", "zh-TW": "恢復", id: "Pemulihan"', 'recovery: { en: "Recovery", "zh-TW": "恢復", id: "Masa sembuh"'),
 ('treat: { en: "Treatment", "zh-TW": "治療", id: "Pengobatan"', 'treat: { en: "Treatment", "zh-TW": "治療", id: "Pengobatan"'),
]
log = []
for a, b in R:
    n = s.count(a)
    assert n == 1, (n, a)
    if a != b:
        s = s.replace(a, b); log.append((a, b))
open(p, "w", encoding="utf8").write(s)
json.dump(log, open("/tmp/hem_id_changes.json", "w"), ensure_ascii=False, indent=1)
print(len(log), "changes")
