#!/usr/bin/env python3
"""
Fetch context-aware, real horizontal photographs from Pixabay API for every
unique vocabulary item across data-6.js .. data-9.js, compress them to
360px-wide WebP (quality=75) under assets/img/<slug>.webp, and update `image`
and `visualDirect` in data-6.js .. data-9.js (preserving `audio`).

Features:
- Respects ~90 req/min Pixabay rate limit + inspects X-RateLimit-* headers.
- Persistent JSON cache in scripts/.cache/pixabay_cache.json + skips existing WebPs.
- Deduplicates by (word, meaning) so homonyms (e.g. compass) get distinct photos.
- Picks distinct photos within the same Unit whenever multiple hits exist.
"""

import hashlib
import io
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

ROOT_DIR = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT_DIR / "assets" / "img"
CACHE_DIR = ROOT_DIR / "scripts" / ".cache"
CACHE_FILE = CACHE_DIR / "pixabay_cache.json"

DATA_FILES = [
    ("6", ROOT_DIR / "data-6.js"),
    ("7", ROOT_DIR / "data-7.js"),
    ("8", ROOT_DIR / "data-8.js"),
    ("9", ROOT_DIR / "data-9.js"),
]

PIXABAY_API = "https://pixabay.com/api/"
TARGET_WIDTH = 360
WEBP_QUALITY = 75
MIN_INTERVAL_SEC = 0.68  # ~88 requests/minute cap
MIN_VALID_WEBP_BYTES = 500
FLUSH_EVERY = 15

# Curated high-precision search queries for school, phrasal, abstract, and ambiguous words
CURATED_QUERY_MAP = {
    "uniform": "school uniform students",
    "look smart": "neat school student",
    "smart": "neat school student",
    "subject": "school textbooks classroom",
    "favourite": "happy thumbs up heart",
    "classmate": "students friends classroom",
    "school bag": "school backpack books",
    "pencil case": "pencil case stationery",
    "pencil sharpener": "pencil sharpener stationery",
    "rubber": "pencil eraser school",
    "calculator": "scientific calculator desk",
    "notebook": "open notebook pen",
    "ruler": "wooden ruler stationery",
    "boarding school": "school building campus",
    "international school": "international students school",
    "secondary school": "high school students",
    "lower secondary school": "middle school classroom",
    "private school": "school campus building",
    "playground": "school playground kids",
    "library": "school library bookshelves",
    "school library": "library bookshelves books",
    "computer room": "computer lab students",
    "swimming pool": "swimming pool water",
    "physical education": "students running sport track",
    "information technology": "computer coding screen",
    "do homework": "student doing homework desk",
    "do exercise": "morning workout exercise",
    "have school lunch": "school lunch tray cafeteria",
    "study new words": "english vocabulary notebook",
    "get good marks": "exam grade paper star",
    "break time": "school recess friends chatting",
    "remember": "brain lightbulb thinking",
    "blackboard": "classroom chalkboard teacher",
    "creative": "painting art creative",
    "confident": "confident smiling speaker",
    "hard-working": "student studying desk",
    "patient": "calm mentor helping",
    "friendly": "friends greeting smiling",
    "helpful": "helping hands teamwork",
    "active": "active outdoor running",
    "hobby": "creative hobbies painting",
    "free time": "relaxing reading park",
    "leisure time": "relaxing park weekend",
    "build dollhouses": "miniature wooden dollhouse",
    "horse riding": "horseback riding outdoor",
    "making models": "building plastic airplane model",
    "collect coins": "old coins collection",
    "collect teddy bears": "teddy bear plush toys",
    "collect stamps": "postage stamps collection",
    "do diy": "diy craft workshop tools",
    "do puzzles": "jigsaw puzzle pieces",
    "surf the net": "person using laptop internet",
    "message friends": "texting smartphone chat",
    "hang out": "teenage friends cafe park",
    "play sport": "teenagers playing basketball",
    "community": "neighborhood community volunteers",
    "suburb": "suburban residential neighborhood",
    "neighbourhood": "friendly suburban street",
    "neighbour": "neighbors talking outdoors",
    "facilities": "public park sports court",
    "craft village": "pottery ceramic handmade craft",
    "handicraft": "woven bamboo basket handicraft",
    "planet earth": "planet earth space view",
    "solar system": "solar system planets space",
    "outer space": "outer space galaxy stars",
    "orbit": "planet earth orbit space",
    "water bodies": "ocean river lake landscape",
    "landform": "mountain valley landform nature",
    "continent": "world map globe continents",
    "pole": "arctic glacier ice pole",
    "ecosystem": "forest river green ecosystem",
    "biodiversity": "tropical rainforest wildlife",
    "pollution": "factory smoke air pollution",
    "water pollution": "polluted river water plastic",
    "air pollution": "city smog factory smoke",
    "noise pollution": "busy city traffic honking",
    "global warming": "melting glacier climate change",
    "deforestation": "cut tree stumps forest",
    "recycle": "recycling bins bottles",
    "reuse": "reusable glass jar bag",
    "reduce": "minimalist eco green energy",
    "solar energy": "solar panels sunlight roof",
    "wind energy": "wind turbines green hill",
    "nuclear energy": "nuclear power plant cooling",
    "hydro power": "hydroelectric dam water",
    "healthy living": "healthy food fresh salad",
    "balanced diet": "healthy balanced meal plate",
    "fast food": "burger fries fast food",
    "stay in shape": "fitness workout jogging",
    "put on weight": "healthy lifestyle scale",
    "sunburn": "sunscreen beach summer sun",
    "acne": "skincare face washing water",
    "chapped lips": "winter cold lip care",
    "community service": "volunteers planting trees",
    "donate": "charity donation box clothes",
    "volunteer": "volunteers helping community",
    "elderly people": "smiling senior elderly couple",
    "homeless people": "charity shelter food help",
    "traditional": "traditional culture lantern",
    "custom": "asian traditional festival",
    "tradition": "cultural heritage ceremony",
    "ancestor": "family heritage old photo",
    "lantern": "colorful glowing paper lanterns",
    "fireworks": "night sky fireworks celebration",
    "lucky money": "red envelopes lunar new year",
    "bamboo dancing": "vietnam traditional bamboo dance",
    "ethnic group": "colorful traditional textile weaving",
    "terraced field": "green terraced rice fields",
    "stilt house": "wooden stilt house countryside",
    "natural disaster": "storm lightning dark clouds",
    "earthquake": "cracked road earthquake damage",
    "volcano": "volcano eruption lava mountain",
    "flood": "flooded street heavy rain",
    "tornado": "tornado storm funnel cloud",
    "tsunami": "giant ocean wave coast",
    "landslide": "mountain cliff rockslide",
    "first aid": "first aid medical kit",
    "emergency kit": "emergency flashlight medical kit",
    "robot": "modern humanoid robot technology",
    "artificial intelligence": "futuristic technology circuit screen",
    "telepathy": "brain wave communication light",
    "hologram": "futuristic hologram digital light",
    "video call": "video call laptop smiling",
    "social media": "smartphone social network apps",
    "bullying": "sad student lonely school",
    "peer pressure": "students talking school hallway",
    "stress": "tired student studying books",
    "teenager": "happy teenagers smiling outdoors",
    "tourism": "tourists sightseeing landmark camera",
    "destination": "scenic travel mountain coast",
    "itinerary": "travel map notebook passport",
    "accommodation": "cozy hotel bedroom resort",
    "souvenir": "travel souvenir gift shop",
    "heritage": "ancient stone temple heritage",
    "career": "young professionals office team",
    "vocational": "mechanic workshop training student",
    "academic": "university graduation library study",
    "software engineer": "programmer coding computer monitor",
    "surgeon": "doctor surgeon hospital operating",
    "architect": "architect blueprint desk model",
    "flight attendant": "airline airplane cabin travel",
}

# Vietnamese meaning hints -> English query fallback
VI_TO_EN_HINTS = [
    ("môi trường", "green forest nature conservation"),
    ("ô nhiễm", "city smog factory pollution"),
    ("tái chế", "recycling plastic bottles bin"),
    ("năng lượng", "solar wind energy green"),
    ("trường", "high school classroom books"),
    ("học sinh", "happy students school classroom"),
    ("giáo viên", "teacher classroom chalkboard"),
    ("bài tập", "student notebook homework desk"),
    ("môn học", "school textbooks study desk"),
    ("sở thích", "creative hobbies painting guitar"),
    ("thể thao", "outdoor sports running football"),
    ("bơi", "swimming pool athlete water"),
    ("âm nhạc", "musical instruments guitar piano"),
    ("nhạc", "headphones listening music"),
    ("phim", "cinema movie theater popcorn"),
    ("lễ hội", "colorful festival lantern celebration"),
    ("truyền thống", "traditional culture heritage craft"),
    ("tết", "red lantern blossom celebration"),
    ("thức ăn", "delicious healthy food table"),
    ("món ăn", "asian dish restaurant food"),
    ("nấu", "cooking kitchen fresh ingredients"),
    ("uống", "fresh juice glass drink"),
    ("du lịch", "travel tourism mountain beach"),
    ("khách sạn", "modern hotel room resort"),
    ("di sản", "ancient temple historic monument"),
    ("thành phố", "modern city skyline street"),
    ("nông thôn", "green countryside rice fields"),
    ("làng", "peaceful village countryside nature"),
    ("giao thông", "city street traffic cars"),
    ("xe đạp", "bicycle riding park path"),
    ("nhà", "cozy modern house living room"),
    ("phòng", "bright modern bedroom interior"),
    ("vườn", "green backyard garden flowers"),
    ("công nghệ", "laptop smartphone modern tech"),
    ("máy tính", "desktop computer workspace desk"),
    ("điện thoại", "smartphone modern screen hand"),
    ("người máy", "robot futuristic technology"),
    ("vũ trụ", "stars galaxy outer space"),
    ("hành tinh", "planet earth stars space"),
    ("thiên tai", "storm dark clouds weather"),
    ("bão", "tropical storm wind rain"),
    ("lũ", "heavy rain flood water"),
    ("sức khỏe", "healthy lifestyle fitness fruit"),
    ("bệnh", "doctor stethoscope medical care"),
    ("nghề", "office career teamwork desk"),
    ("công việc", "laptop office working desk"),
    ("mua sắm", "shopping mall bags store"),
    ("chợ", "fresh market fruits vegetables"),
    ("tiền", "coins banknotes savings wallet"),
    ("gia đình", "happy family smiling home"),
    ("bạn bè", "friends laughing outdoors"),
    ("cảm xúc", "happy smiling portrait face"),
    ("tự nhiên", "mountain lake nature landscape"),
    ("động vật", "wildlife animal nature forest"),
    ("cây", "green tree forest sunlight"),
    ("biển", "blue ocean beach waves"),
    ("núi", "scenic mountain peak clouds"),
    ("sông", "calm river nature landscape"),
    ("tiếng anh", "english books dictionary study"),
    ("giao tiếp", "people talking coffee meeting"),
]

THEME_FALLBACK_QUERIES = {
    "school": "classroom study notebook desk",
    "home": "cozy living room interior home",
    "people": "smiling friends teenagers park",
    "city_travel": "scenic travel street city",
    "nature_green": "green forest landscape nature",
    "festivals_culture": "colorful lanterns festival celebration",
    "tech_space": "modern technology laptop stars",
    "food": "fresh healthy meal food",
    "work_future": "modern office teamwork career",
}

STOP_WORDS = {
    "a", "an", "the", "to", "be", "is", "are", "of", "in", "on", "at",
    "for", "with", "by", "from", "and", "or", "into", "out", "up", "down",
    "sb", "sth", "ones", "one's", "someone", "something", "do", "make",
    "have", "get", "take", "go", "give", "keep", "put",
}


def parse_data_file(path: Path, grade: str):
    text = path.read_text(encoding="utf8")
    pat = re.compile(rf'(window\.APP_DATA\.grades\["{grade}"\]\s*=\s*)(\{{.*\}})(\s*;?\s*)$', re.S)
    m = pat.search(text)
    if not m:
        raise RuntimeError(f"Could not parse JSON object in {path}")
    prefix = m.group(1)
    idx = text.index(prefix)
    header = text[:idx]
    return header, prefix, json.loads(m.group(2))


def write_data_file(path: Path, header: str, prefix: str, data: dict):
    new_text = header + prefix + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    path.write_text(new_text, encoding="utf8")


def normalize_text(s: str) -> str:
    return re.sub(r"\s+", " ", str(s or "").strip().lower())


def pick_unit_theme(unit_id: str, title: str, topic: str) -> str:
    txt = f"{unit_id} {title} {topic}".lower()
    if any(k in txt for k in ("food", "drink", "eat")):
        return "food"
    if any(k in txt for k in ("house", "home")):
        return "home"
    if any(k in txt for k in ("school", "visit to a school", "healthy living for teens")):
        return "school"
    if any(k in txt for k in ("tet", "festival", "custom", "tradition", "ethnic", "past", "lifestyle")):
        return "festivals_culture"
    if any(k in txt for k in ("wonder", "green", "environment", "energy", "planet earth", "disaster")):
        return "nature_green"
    if any(k in txt for k in ("television", "robot", "communication", "science", "technology", "electronic", "other planets")):
        return "tech_space"
    if any(k in txt for k in ("career", "community", "teenager", "english", "shopping")):
        return "work_future"
    if any(k in txt for k in ("neighbour", "city", "cities", "traffic", "tourism", "countryside", "travelling")):
        return "city_travel"
    if any(k in txt for k in ("friend", "hobby", "hobbies", "leisure", "health", "experience", "sport", "film", "music")):
        return "people"
    return "school"


def make_image_slug(word: str, meaning: str, slug_to_key: dict) -> str:
    w_norm = normalize_text(word)
    m_norm = normalize_text(meaning)
    item_key = f"{w_norm}||{m_norm}"

    ascii_text = unicodedata.normalize("NFKD", w_norm).encode("ascii", "ignore").decode("ascii")
    base = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-") or "vocab"
    if len(base) > 68:
        base = base[:60].rstrip("-") + "-" + hashlib.sha1(w_norm.encode("utf8")).hexdigest()[:5]

    existing_key = slug_to_key.get(base)
    if existing_key is None or existing_key == item_key:
        slug_to_key[base] = item_key
        return base

    # Homonym with distinct Vietnamese meaning gets its own photo slug
    alt = f"{base}-{hashlib.sha1(item_key.encode('utf8')).hexdigest()[:4]}"
    slug_to_key[alt] = item_key
    return alt


def clean_english_phrase(word: str) -> str:
    w = normalize_text(word)
    w = re.sub(r"\([^)]*\)", " ", w)
    w = w.replace("/", " ").replace("...", " ").replace("-", " ")
    w = re.sub(r"^to\s+", "", w)
    w = re.sub(r"\s+", " ", w).strip()
    return w


def build_queries(word: str, meaning: str, theme: str):
    w_norm = normalize_text(word)
    m_norm = normalize_text(meaning)
    cleaned = clean_english_phrase(word)

    queries = []

    def add_q(q_str: str, is_direct: bool):
        q_clean = re.sub(r"\s+", " ", q_str.strip())
        if len(q_clean) > 100:
            q_clean = q_clean[:100].rsplit(" ", 1)[0]
        if q_clean and not any(q_clean == existing[0] for existing in queries):
            queries.append((q_clean, is_direct))

    # Meaning-aware overrides for homonyms
    if "com-pa" in m_norm or "compa" in m_norm:
        add_q("drawing compass math", True)
    elif "la bàn" in m_norm:
        add_q("navigation compass map", True)
    elif ("tẩy" in m_norm or "gôm" in m_norm) and "rubber" in w_norm:
        add_q("pencil eraser school", True)
    elif "nhà máy" in m_norm and "plant" in w_norm:
        add_q("industrial factory plant", True)
    elif ("suối" in m_norm or "lò xo" in m_norm) and "spring" in w_norm:
        add_q("mountain water spring stream", True)

    if w_norm in CURATED_QUERY_MAP:
        add_q(CURATED_QUERY_MAP[w_norm], True)
    if cleaned in CURATED_QUERY_MAP:
        add_q(CURATED_QUERY_MAP[cleaned], True)

    # Direct cleaned phrase
    if cleaned:
        add_q(cleaned, True)

    # Meaningful tokens (e.g. "do homework" -> "homework", plus theme context if short)
    tokens = [t for t in re.findall(r"[a-z0-9]+", cleaned) if t not in STOP_WORDS and len(t) >= 3]
    if tokens:
        joined = " ".join(tokens)
        if joined != cleaned:
            add_q(joined, True)
        if len(tokens) == 1:
            # Add gentle theme hint if single abstract token fails or needs disambiguation
            theme_word = THEME_FALLBACK_QUERIES.get(theme, "education").split()[0]
            add_q(f"{tokens[0]} {theme_word}", True)
        elif len(tokens) >= 2:
            add_q(tokens[-1], True)

    # Vietnamese meaning -> English visual keyword
    for vi_kw, en_q in VI_TO_EN_HINTS:
        if vi_kw in m_norm:
            add_q(en_q, True)
            break

    # Broad unit theme fallback (always cached across items in same theme)
    add_q(THEME_FALLBACK_QUERIES.get(theme, "classroom study notebook desk"), False)
    return queries


class PixabayClient:
    def __init__(self, api_key: str, cache: dict):
        self.api_key = api_key
        self.cache = cache
        self.last_call_ts = 0.0
        self.api_calls = 0

    def search(self, query: str):
        q_key = query.lower().strip()
        q_cache = self.cache.setdefault("queries", {})
        if q_key in q_cache:
            return q_cache[q_key]

        for attempt in range(1, 5):
            elapsed = time.monotonic() - self.last_call_ts
            if elapsed < MIN_INTERVAL_SEC:
                time.sleep(MIN_INTERVAL_SEC - elapsed)

            params = urllib.parse.urlencode(
                {
                    "key": self.api_key,
                    "q": query,
                    "image_type": "photo",
                    "safesearch": "true",
                    "orientation": "horizontal",
                    "per_page": 10,
                    "lang": "en",
                }
            )
            url = f"{PIXABAY_API}?{params}"
            req = urllib.request.Request(url, headers={"User-Agent": "VocabGrammarArena/5.1"})

            try:
                self.last_call_ts = time.monotonic()
                self.api_calls += 1
                with urllib.request.urlopen(req, timeout=20) as resp:
                    rem = resp.headers.get("X-RateLimit-Remaining")
                    rst = resp.headers.get("X-RateLimit-Reset")
                    body = json.loads(resp.read().decode("utf8"))
                    if rem is not None and rst is not None:
                        try:
                            if int(rem) <= 3:
                                wait_s = max(2, min(int(rst) + 1, 65))
                                print(f"  [RateLimit] Remaining={rem}, sleeping {wait_s}s...", flush=True)
                                time.sleep(wait_s)
                        except ValueError:
                            pass

                    hits = [
                        {
                            "id": h.get("id"),
                            "url": h.get("webformatURL") or h.get("previewURL"),
                            "tags": h.get("tags", ""),
                            "w": h.get("webformatWidth", 0),
                            "h": h.get("webformatHeight", 0),
                        }
                        for h in (body.get("hits") or [])
                        if h.get("webformatURL")
                    ]
                    q_cache[q_key] = hits
                    return hits
            except urllib.error.HTTPError as err:
                if err.code == 429:
                    rst = err.headers.get("X-RateLimit-Reset")
                    wait_s = 30
                    if rst:
                        try:
                            wait_s = max(5, min(int(rst) + 2, 70))
                        except ValueError:
                            pass
                    print(f"  [HTTP 429] Rate limited, sleeping {wait_s}s...", flush=True)
                    time.sleep(wait_s)
                    continue
                if err.code in (400, 401, 403):
                    msg = err.read().decode("utf8", errors="ignore")
                    raise RuntimeError(f"Pixabay API error HTTP {err.code}: {msg}")
                time.sleep(1.5 * attempt)
            except Exception:
                time.sleep(1.5 * attempt)

        q_cache[q_key] = []
        return []


def download_and_save_webp(image_url: str, out_path: Path) -> int:
    last_err = None
    for attempt in range(1, 4):
        try:
            req = urllib.request.Request(image_url, headers={"User-Agent": "VocabGrammarArena/5.1"})
            with urllib.request.urlopen(req, timeout=25) as resp:
                raw_bytes = resp.read()

            with Image.open(io.BytesIO(raw_bytes)) as img:
                img = ImageOps.exif_transpose(img)
                if img.mode not in ("RGB", "RGBA"):
                    img = img.convert("RGB")
                elif img.mode == "RGBA":
                    bg = Image.new("RGB", img.size, (255, 255, 255))
                    bg.paste(img, mask=img.split()[3])
                    img = bg

                w, h = img.size
                # Center-crop extreme wide panoramas so 4:3 containers never lose vertical detail
                if h > 0 and (w / h) > 1.85:
                    target_w = int(h * 1.65)
                    left = max(0, (w - target_w) // 2)
                    img = img.crop((left, 0, left + target_w, h))
                    w, h = img.size

                if w > TARGET_WIDTH:
                    new_h = max(1, round(h * (TARGET_WIDTH / w)))
                    img = img.resize((TARGET_WIDTH, new_h), Image.Resampling.LANCZOS)

                tmp_path = out_path.with_suffix(".webp.tmp")
                img.save(tmp_path, format="WEBP", quality=WEBP_QUALITY, method=4)
                sz = tmp_path.stat().st_size
                if sz < MIN_VALID_WEBP_BYTES:
                    raise RuntimeError(f"WebP too small ({sz} bytes)")
                os.replace(tmp_path, out_path)
                return sz
        except Exception as exc:
            last_err = exc
            time.sleep(1.0 * attempt)

    raise RuntimeError(f"Failed downloading/converting {image_url}: {last_err}")


def load_cache() -> dict:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    if CACHE_FILE.exists():
        try:
            return json.loads(CACHE_FILE.read_text(encoding="utf8"))
        except Exception:
            pass
    return {"queries": {}, "items": {}}


def save_cache(cache: dict):
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = CACHE_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf8")
    os.replace(tmp, CACHE_FILE)


def main():
    api_key = os.environ.get("PIXABAY_API_KEY", "").strip()
    if not api_key:
        print("ERROR: PIXABAY_API_KEY environment variable is required.", file=sys.stderr)
        sys.exit(1)

    IMG_DIR.mkdir(parents=True, exist_ok=True)
    cache = load_cache()
    item_cache = cache.setdefault("items", {})
    client = PixabayClient(api_key, cache)

    parsed_files = []
    slug_to_key = {}
    unique_specs = {}  # item_key -> (word, meaning, theme, slug, first_unit_id)

    for grade, path in DATA_FILES:
        header, prefix, data = parse_data_file(path, grade)
        for u in data["units"]:
            theme = pick_unit_theme(u["id"], u["title"], u.get("topic", ""))
            for v in u["vocab"]:
                w_norm = normalize_text(v["word"])
                m_norm = normalize_text(v["meaning"])
                item_key = f"{w_norm}||{m_norm}"
                slug = make_image_slug(v["word"], v["meaning"], slug_to_key)
                if item_key not in unique_specs:
                    unique_specs[item_key] = (v["word"], v["meaning"], theme, slug, u["id"])
        parsed_files.append((grade, path, header, prefix, data))

    total_unique = len(unique_specs)
    print(f"Loaded {total_unique} unique (word, meaning) image slots across Grades 6-9.", flush=True)

    used_hit_ids_by_unit = {}
    processed = 0
    direct_unique = 0
    fallback_unique = 0
    downloaded_new = 0
    reused_disk = 0

    try:
        for item_key, (word, meaning, theme, slug, unit_id) in unique_specs.items():
            processed += 1
            out_path = IMG_DIR / f"{slug}.webp"
            cached_meta = item_cache.get(item_key)

            if out_path.exists() and out_path.stat().st_size > MIN_VALID_WEBP_BYTES and cached_meta:
                if cached_meta.get("direct"):
                    direct_unique += 1
                else:
                    fallback_unique += 1
                if cached_meta.get("hit_id"):
                    used_hit_ids_by_unit.setdefault(unit_id, set()).add(cached_meta["hit_id"])
                reused_disk += 1
                continue

            queries = build_queries(word, meaning, theme)
            chosen_hit = None
            chosen_direct = False
            chosen_query = ""
            unit_used = used_hit_ids_by_unit.setdefault(unit_id, set())

            for q_str, is_direct in queries:
                hits = client.search(q_str)
                if not hits:
                    continue
                # Prefer an unused hit inside this unit
                pick = next((h for h in hits if h["id"] not in unit_used), hits[0])
                chosen_hit = pick
                chosen_direct = is_direct
                chosen_query = q_str
                break

            if not chosen_hit:
                # Emergency general school photo if even theme fallback failed
                hits = client.search("education books study")
                if not hits:
                    raise RuntimeError(f"Zero Pixabay hits even on final fallback for {word!r}")
                chosen_hit = hits[0]
                chosen_direct = False
                chosen_query = "education books study"

            if not (out_path.exists() and out_path.stat().st_size > MIN_VALID_WEBP_BYTES):
                download_and_save_webp(chosen_hit["url"], out_path)
                downloaded_new += 1
            else:
                reused_disk += 1

            unit_used.add(chosen_hit["id"])
            item_cache[item_key] = {
                "slug": slug,
                "hit_id": chosen_hit["id"],
                "query": chosen_query,
                "direct": chosen_direct,
            }
            if chosen_direct:
                direct_unique += 1
            else:
                fallback_unique += 1

            if processed % FLUSH_EVERY == 0 or processed == total_unique:
                save_cache(cache)
                print(
                    f"  Progress: {processed}/{total_unique} | api_calls={client.api_calls} | "
                    f"new={downloaded_new}, reused={reused_disk} | direct={direct_unique}, fallback={fallback_unique}",
                    flush=True,
                )
    finally:
        save_cache(cache)

    # Re-read latest data-*.js right before writing so fields added concurrently (e.g. audio) are preserved!
    total_vocab = 0
    direct_entries = 0
    total_bytes = sum(p.stat().st_size for p in IMG_DIR.glob("*.webp"))

    for grade, path in DATA_FILES:
        header, prefix, data = parse_data_file(path, grade)
        for u in data["units"]:
            for v in u["vocab"]:
                total_vocab += 1
                item_key = f"{normalize_text(v['word'])}||{normalize_text(v['meaning'])}"
                meta = item_cache[item_key]
                v["image"] = f"assets/img/{meta['slug']}.webp"
                v["visualDirect"] = bool(meta["direct"])
                if v["visualDirect"]:
                    direct_entries += 1
        write_data_file(path, header, prefix, data)
        print(f"Updated WebP image paths in {path.name}", flush=True)

    mb = total_bytes / (1024 * 1024)
    print(
        f"SUCCESS: {total_unique} unique WebP files ready ({mb:.2f} MB total). "
        f"entries={total_vocab}, direct={direct_entries} ({direct_entries*100//total_vocab}%), "
        f"api_calls={client.api_calls}."
    )


if __name__ == "__main__":
    main()
