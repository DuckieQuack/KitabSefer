import json
import time
import urllib.request
from deep_translator import GoogleTranslator

he_trans = GoogleTranslator(source="en", target="iw")
ar_trans = GoogleTranslator(source="en", target="ar")

def tr(text, lang):
    if not text or not isinstance(text, str):
        return ""
    try:
        translator = he_trans if lang == "he" else ar_trans
        res = translator.translate(text[:4500])
        time.sleep(0.15)
        return res or text
    except Exception:
        return text

def translate_items(items, fields):
    for item in items:
        for field in fields:
            val = item.get(field, "")
            if not val:
                continue
            if not item.get(f"{field}_he"):
                item[f"{field}_he"] = tr(val, "he")
            if not item.get(f"{field}_ar"):
                item[f"{field}_ar"] = tr(val, "ar")
    return items

# 1. Translate Dietary Rules
with open("data/dietary.json", "r", encoding="utf-8") as f:
    dietary = json.load(f)

dietary = translate_items(dietary, ["topic", "rule", "shared"])
with open("data/dietary.json", "w", encoding="utf-8") as f:
    json.dump(dietary, f, ensure_ascii=False, indent=2)

# 2. Translate Shared Stories
with open("data/stories.json", "r", encoding="utf-8") as f:
    stories = json.load(f)

stories = translate_items(stories, ["title", "summary"])
with open("data/stories.json", "w", encoding="utf-8") as f:
    json.dump(stories, f, ensure_ascii=False, indent=2)
# 3. Translate Calendar Observances
with open("data/calendars.json", "r", encoding="utf-8") as f:
    calendars = json.load(f)

calendars = translate_items(calendars, ["timing", "name", "summary"])
with open("data/calendars.json", "w", encoding="utf-8") as f:
    json.dump(calendars, f, ensure_ascii=False, indent=2)

# 4. Translate Texts & Law Notes
with open("data/texts.json", "r", encoding="utf-8") as f:
    texts = json.load(f)

texts = translate_items(texts, ["text", "law"])
with open("data/texts.json", "w", encoding="utf-8") as f:
    json.dump(texts, f, ensure_ascii=False, indent=2)

print(f"Translated {len(dietary)} dietary, {len(stories)} stories, {len(calendars)} calendar, and {len(texts)} text entries!")
