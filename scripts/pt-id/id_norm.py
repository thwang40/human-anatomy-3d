# v15: Indonesian text normalizer for Pocket TTS (numbers, units, symbols -> spoken words). Display text is unchanged.
import re
ONES = ["nol","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan","sepuluh","sebelas"]
def terbilang(n):
    n = int(n)
    if n < 12: return ONES[n]
    if n < 20: return ONES[n-10] + " belas"
    if n < 100: return ONES[n//10] + " puluh" + ("" if n%10==0 else " " + ONES[n%10])
    if n < 200: return "seratus" + ("" if n==100 else " " + terbilang(n-100))
    if n < 1000: return ONES[n//100] + " ratus" + ("" if n%100==0 else " " + terbilang(n%100))
    if n < 2000: return "seribu" + ("" if n==1000 else " " + terbilang(n-1000))
    if n < 10**6: return terbilang(n//1000) + " ribu" + ("" if n%1000==0 else " " + terbilang(n%1000))
    if n < 10**9: return terbilang(n//10**6) + " juta" + ("" if n%10**6==0 else " " + terbilang(n%10**6))
    return terbilang(n//10**9) + " miliar" + ("" if n%10**9==0 else " " + terbilang(n%10**9))
def numword(s):
    s = s.replace(".", "")
    if "," in s:
        a, b = s.split(",", 1)
        return terbilang(a or 0) + " koma " + " ".join(ONES[int(d)] for d in b)
    return terbilang(s)
NUM = r"\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?"
UNITS = [("°C","derajat Celsius"),("°F","derajat Fahrenheit"),("°","derajat"),("%","persen"),("mg/dL","miligram per desiliter"),("km/jam","kilometer per jam"),("km/h","kilometer per jam"),("m/s","meter per detik"),
  ("mm²","milimeter persegi"),("cm²","sentimeter persegi"),("m²","meter persegi"),("m³","meter kubik"),("µm","mikrometer"),("μm","mikrometer"),("mmHg","milimeter air raksa"),("mAh","miliampere jam"),
  ("kWh","kilowatt jam"),("kW","kilowatt"),("MHz","megahertz"),("GHz","gigahertz"),("kHz","kilohertz"),("Hz","hertz"),("mm","milimeter"),("cm","sentimeter"),("km","kilometer"),("kg","kilogram"),("mg","miligram"),("ml","mililiter"),("mL","mililiter"),("mSv","milisievert"),
  ("dB","desibel"),("rpm","putaran per menit"),("kPa","kilopascal"),("MPa","megapascal"),("psi","psi"),("bar","bar"),("mA","miliampere"),("A","ampere"),("V","volt"),("W","watt"),("g","gram"),("L","liter"),("m","meter"),("s","detik"),("nm","nanometer"),("lm","lumen"),("K","kelvin"),("N","newton"),("J","joule"),("ms","milidetik")]
UNITS.sort(key=lambda u: -len(u[0]))
UNIT_RE = "|".join(re.escape(u[0]) for u in UNITS)
UMAP = dict(UNITS)
# anatomy-3d: Roman-numeral grades (Tingkat I-IV) read as Indonesian numbers; "BAB" read as "buang air besar".
ROMAN = {"I": "satu", "II": "dua", "III": "tiga", "IV": "empat"}
RN = r"(IV|III|II|I)"
def roman_fix(t):
    t = re.sub(r"\b" + RN + r"\s*[–—-]\s*" + RN + r"\b", lambda m: ROMAN[m.group(1)] + " sampai " + ROMAN[m.group(2)], t)
    t = re.sub(r"\b(Tingkat|tingkat|Derajat|derajat|Stadium|stadium|Kelas|kelas|Grade|grade)\s+" + RN + r"\b", lambda m: m.group(1) + " " + ROMAN[m.group(2)], t)
    t = re.sub(r"\b(IV|III|II)\b", lambda m: ROMAN[m.group(1)], t)
    return t
def norm(t):
    t = roman_fix(t)
    t = re.sub(r"^(\d+)\.\s+", r"Langkah \1, ", t)
    t = re.sub(r"\bBAB\b", "buang air besar", t)
    # diabetes abbreviations, Greek beta, comparison symbols, and dot-decimals
    t = re.sub(r"\bHbA1c\b", "ha be a satu se", t)
    # anemia abbreviations and units
    t = re.sub(r"\bg/dL\b", "gram per desiliter", t)
    t = re.sub(r"\bfL\b", "femtoliter", t)
    t = re.sub(r"\bCBC\b", "si bi si", t)
    # lymphoma abbreviations
    # hypertension abbreviations and numbers
    t = re.sub(r"\bDASH\b", "des", t)
    # stroke abbreviations
    t = re.sub(r"\bBE[- ]?FAST\b", "be e fas", t)
    t = re.sub(r"\bTIA\b", "te i a", t)
    t = re.sub(r"\btPA\b", "te pe a", t)
    t = re.sub(r"\bAF\b", "a ef", t)
    t = re.sub(r"\bIGD\b", "i ge de", t)
    t = re.sub(r"\bLDL\b", "el de el", t)
    t = re.sub(r"\bFAST\b", "fas", t)
    t = re.sub(r"\bUGD\b", "u ge de", t)
    t = re.sub(r"\b722\b", "tujuh dua dua", t)
    t = re.sub(r"\b119\b", "satu satu sembilan", t)
    # athlete's foot & nail fungus terms
    t = re.sub(r"\bKOH\b", "ka o ha", t)
    t = re.sub(r"\bterbinafine\b", "terbinafin", t, flags=re.I)
    t = re.sub(r"\bitraconazole\b", "itrakonazol", t, flags=re.I)
    t = re.sub(r"\bhair dryer\b", "her drayer", t, flags=re.I)
    t = re.sub(r"\bgym\b", "jim", t, flags=re.I)
    t = re.sub(r"\bmmHg\b", "milimeter air raksa", t)
    t = re.sub(r"\bPET[- ]?CT\b", "pet si ti", t)
    t = re.sub(r"\bCAR-T\b", "kar te", t)
    t = re.sub(r"\bGPS\b", "ji pi es", t)
    t = re.sub(r"\bTHT\b", "te ha te", t)
    t = re.sub(r"\bMCV\b", "em si vi", t)
    t = re.sub(r"\bEPO\b", "e pe o", t)
    t = re.sub(r"\bHb\b", "ha be", t)
    t = re.sub(r"\bOGTT\b", "o ge te te", t)
    t = re.sub(r"\bGLUT4\b", "glut empat", t)
    t = re.sub(r"\bGLP-1\b", "ge el pe satu", t)
    t = re.sub(r"\bSGLT2\b", "es ge el te dua", t)
    t = re.sub(r"\bGI\b", "ge i", t)
    t = re.sub(r"\bFIT\b", "ef i te", t)
    t = re.sub(r"\b0\s*[–—-]\s*IV\b", "nol sampai empat", t)
    t = re.sub(r"\bCT\s+scan\b", "si ti sken", t)
    t = re.sub(r"\bCT\b", "si ti", t)
    t = re.sub(r"\b3D-nya\b", "tiga dimensinya", t)
    t = re.sub(r"\b3D\b", "tiga dimensi", t)
    t = re.sub(r"\b2D\b", "dua dimensi", t)
    t = re.sub(r"\bL\s+atau\s+R\b", "el atau er", t)
    t = re.sub(r"\bX-ray\b", "eks rei", t, flags=re.I)
    t = re.sub(r"\bPRP\b", "pe er pe", t)
    # thyroid abbreviations
    t = re.sub(r"\bFree\s*T\s*4\b", "fri te empat", t)
    t = re.sub(r"\bTSH\b", "te es ha", t)
    t = re.sub(r"\bT\s*4\b", "te empat", t)
    t = re.sub(r"\bTI[- ]?RADS\b", "ti rads", t)
    t = re.sub(r"\bFNA\b", "ef en a", t)
    t = re.sub(r"\bmIU\s*/\s*L\b", "mili unit internasional per liter", t)
    t = re.sub(r"\bng\s*/\s*dL\b", "nanogram per desiliter", t)
    # kidney abbreviations
    t = re.sub(r"\beGFR\b", "e ge ef er", t)
    t = re.sub(r"\bNSAID\b", "en es a i de", t)
    t = re.sub(r"\bUACR\b", "u a se er", t)
    t = re.sub(r"\bmg\s*/\s*g\b", "miligram per gram", t)
    t = re.sub(r"\bmg\s*/\s*dL\b", "miligram per desiliter", t)
    t = re.sub(r"\b3b\b", "tiga be", t)
    # fatty liver abbreviations
    t = re.sub(r"\bvs\b", "dibanding", t)
    t = re.sub(r"\bU\s*/\s*L\b", "unit per liter", t)
    t = t.replace("γ-GT", "gama ge te").replace("γ", "gama")
    t = re.sub(r"\bSGOT\b", "es ge o te", t)
    t = re.sub(r"\bSGPT\b", "es ge pe te", t)
    t = re.sub(r"\bGOT\b", "ge o te", t)
    t = re.sub(r"\bGPT\b", "ge pe te", t)
    t = re.sub(r"\bAST\b", "a es te", t)
    t = re.sub(r"\bALT\b", "a el te", t)
    t = re.sub(r"\bGGT\b", "ge ge te", t)
    t = re.sub(r"\bFIB[- ]?4\b", "fib empat", t)
    t = re.sub(r"\bMASH\b", "mesy", t)
    t = re.sub(r"\bhepatitis B\b", "hepatitis be", t, flags=re.I)
    t = re.sub(r"\bhepatitis be dan C\b", "hepatitis be dan se", t)
    t = re.sub(r"\bhepatitis be atau C\b", "hepatitis be atau se", t, flags=re.I)
    t = re.sub(r"\bhepatitis C\b", "hepatitis se", t, flags=re.I)
    t = re.sub(r"\bUSG\b", "u es ge", t)
    t = re.sub(r"\bMRI\b", "em er i", t)
    t = re.sub(r"\bHP\b", "ha pe", t)
    # glaucoma & macular degeneration abbreviations
    t = re.sub(r"\b20-20-20\b", "dua puluh dua puluh dua puluh", t)
    t = re.sub(r"\banti-VEGF\b", "anti ve e ge ef", t, flags=re.I)
    t = re.sub(r"\bAREDS2\b", "areds dua", t)
    t = re.sub(r"\bOCT\b", "o se te", t)
    t = re.sub(r"\bAMD\b", "a em de", t)
    t = re.sub(r"\bSLT\b", "es el te", t)
    t = re.sub(r"\bUV\b", "u ve", t)
    t = t.replace("β-", "beta ").replace("β", "beta")
    t = re.sub(r"≥\s*", "minimal ", t).replace("≤", "maksimal ").replace("<", "di bawah ").replace(">", "di atas ")
    t = re.sub(r"(?<!\d)(\d{1,3})\.(\d{1,2})(?!\d)", r"\1,\2", t)
    t = t.replace("CO₂","CO dua").replace("H₂O","H dua O").replace("PM2.5","PM dua koma lima").replace("PM2,5","PM dua koma lima")
    t = re.sub(r"No\.\s?(\d+)", lambda m: "nomor " + terbilang(m.group(1)), t)
    t = t.replace("❄️", "salju").replace("❄", "salju").replace("🌤️", "matahari").replace("🌤", "matahari").replace("🔥", "api").replace("→", " menjadi ")
    t = re.sub(r"[\u2600-\u27BF\U0001F300-\U0001FAFF\uFE0F•]+", " ", t)
    t = re.sub(r"(\d)\s*[–-]\s*(\d)", r"\1 sampai \2", t)
    t = re.sub(r"(\d+)/(\d+)", lambda m: {"1/2":"setengah","1/4":"seperempat","3/4":"tiga perempat"}.get(m.group(0), terbilang(m.group(1)) + " per " + terbilang(m.group(2))), t)
    t = re.sub(r"(\d+):(\d+)", lambda m: terbilang(m.group(1)) + " banding " + terbilang(m.group(2)), t)
    t = re.sub(r"~\s*", "sekitar ", t).replace("≈", "sekitar").replace("±", "plus minus")
    t = re.sub(r"(" + NUM + r")\s*×", lambda m: m.group(1) + " kali", t)
    t = re.sub(r"(" + NUM + r")-an\b", lambda m: numword(m.group(1)) + "an", t)
    t = re.sub(r"(" + NUM + r")\s?(" + UNIT_RE + r")(?![A-Za-z])", lambda m: m.group(1) + " " + UMAP[m.group(2)], t)
    t = re.sub(r"(?<=\s)°C\b|°C", " derajat Celsius", t).replace("°", " derajat").replace("%", " persen")
    t = re.sub(r"([A-Za-z])(\d+)", lambda m: m.group(1) + " " + numword(m.group(2)), t)
    t = re.sub(NUM, lambda m: numword(m.group(0)), t)
    t = t.replace(" = ", " sama dengan ").replace("=", " sama dengan ").replace("&", "dan")
    t = re.sub(r"(?<=[A-Za-z])\s*/\s*(?=[A-Za-z])", " atau ", t)
    t = t.replace("m³", "meter kubik").replace("m²", "meter persegi")
    t = re.sub(r"\s*[—–]\s*", ", ", t)
    t = t.replace('"', "").replace("“","").replace("”","").replace("(", ", ").replace(")", ", ")
    t = re.sub(r"\s*,\s*(,\s*)+", ", ", t); t = re.sub(r",\s*([.;!?:])", r"\1", t); t = re.sub(r"^\s*,\s*", "", t)
    t = re.sub(r"\s+", " ", t).strip(); t = re.sub(r"\s+([,.;:!?])", r"\1", t)
    if t and t[-1] not in ".!?": t = t.rstrip(";:,") + "."
    return t
if __name__ == "__main__":
    import json, sys
    J = json.load(open(sys.argv[1]))
    seen = 0
    for j in J:
        for s in j["segs"]:
            if re.search(r"[^A-Za-zÀ-ÿ\s.,'!?;:()\-]", s):
                n = norm(s)
                if seen < int(sys.argv[2]): print("  ", s, "\n=>", n)
                seen += 1
                if re.search(r"[^A-Za-zÀ-ÿ\s.,'!?;:\-]", n): print("LEFT:", n)
    print("changed", seen)
