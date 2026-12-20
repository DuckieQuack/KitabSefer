import json
import urllib.request

def fetch_json(url, timeout=8):
    req = urllib.request.Request(url, headers={"User-Agent": "KitabSefer-Builder/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))

# Load existing texts so nothing is lost
with open("data/texts.json", "r", encoding="utf-8") as f:
    texts = json.load(f)

seen = {t["source"] for t in texts}

# ==========================================
# 1. JEWISH: Pirkei Avot, Psalms & Mishneh Torah (Halakha)
# ==========================================
sefaria_ranges = [
    ("Pirkei_Avot", "Pirkei Avot", "Rabbinic ethical guidance (Mishnah).", range(1, 7), range(1, 20)),
    ("Psalms", "Psalms (Tehillim)", "Liturgical poetry, prayer, and gratitude.", [23, 27, 34, 91, 100, 121, 150], range(1, 15)),
    ("Mishneh_Torah,_Human_Dispositions", "Mishneh Torah • Hilchot De'ot", "Maimonides' Halakhic rulings on character, health, and speech.", range(1, 5), range(1, 12)),
    ("Mishneh_Torah,_Gifts_to_the_Poor", "Mishneh Torah • Hilchot Matanot Aniyim", "Halakhic laws governing charity (Tzedakah) and social welfare.", [1, 7, 10], range(1, 10))
]

for api_book, display_name, law_note, chapters, verses in sefaria_ranges:
    for ch in chapters:
        for v in verses:
            src = f"{display_name} {ch}:{v}"
            if src in seen:
                continue
            try:
                data = fetch_json(f"https://sefaria.org{api_book}.{ch}.{v}?context=0")
                he = data.get("he", "")
                en = data.get("text", "")
                if isinstance(he, str) and isinstance(en, str) and he.strip() and en.strip():
                    texts.append({
                        "tradition": "jewish",
                        "source": src,
                        "script": he.strip(),
                        "text": en.strip(),
                        "law": law_note
                    })
                    seen.add(src)
            except Exception:
                pass

# ==========================================
# 2. ISLAM: Multiple Quran Surahs (Ethics, Law & Stories)
# ==========================================
quran_surahs = [
    (1, "Surah Al-Fatihah", "The Opening prayer recited in every daily Salah.", 7),
    (2, "Surah Al-Baqarah", "Foundational guidance on faith, fasting, charity, and law.", 40),
    (31, "Surah Luqman", "Parental wisdom, humility, gratitude, and moral character.", 20),
    (49, "Surah Al-Hujurat", "Social etiquette, peacemaking, avoiding suspicion, and human brotherhood.", 18),
    (55, "Surah Ar-Rahman", "Reflection on divine mercy, balance (Mizan), and creation.", 25)
]

for surah_num, surah_name, law_note, max_ayah in quran_surahs:
    try:
        ar_ayahs = fetch_json(f"https://alquran.cloud{surah_num}/quran-uthmani")["data"]["ayahs"]
        en_ayahs = fetch_json(f"https://alquran.cloud{surah_num}/en.sahih")["data"]["ayahs"]
        for i in range(min(max_ayah, len(ar_ayahs), len(en_ayahs))):
            src = f"Quran • {surah_name} {surah_num}:{i+1}"
            if src not in seen:
                texts.append({
                    "tradition": "islam",
                    "source": src,
                    "script": ar_ayahs[i]["text"],
                    "text": en_ayahs[i]["text"],
                    "law": law_note
                })
                seen.add(src)
    except Exception as e:
        print(f"Skipping {surah_name}:", e)

# ==========================================
# 3. ISLAM: 40 Hadith Nawawi (Core Fiqh & Ethics)
# ==========================================
try:
    ar_hadiths = fetch_json("https://jsdelivr.net")["hadiths"]
    en_hadiths = fetch_json("https://jsdelivr.net")["hadiths"]
    for i in range(min(len(ar_hadiths), len(en_hadiths))):
        num = en_hadiths[i].get("hadithnumber", i + 1)
        src = f"Hadith • An-Nawawi #{num}"
        if src not in seen and en_hadiths[i].get("text"):
            texts.append({
                "tradition": "islam",
                "source": src,
                "script": ar_hadiths[i].get("text", ""),
                "text": en_hadiths[i]["text"].strip(),
                "law": "Foundational prophetic tradition (Hadith) used across Islamic jurisprudence (Fiqh)."
            })
            seen.add(src)
except Exception as e:
    print("Hadith fetch note:", e)

with open("data/texts.json", "w", encoding="utf-8") as f:
    json.dump(texts, f, ensure_ascii=False, indent=2)

print(f"Total Sacred Texts & Legal Rulings saved: {len(texts)}")
