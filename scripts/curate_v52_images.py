#!/usr/bin/env python3
"""
Vocab & Grammar Arena v5.2 — Curate Concrete vs Abstract Vocabulary Images

1. Classifies every vocab item across data-6.js .. data-9.js into:
   - Concrete (visually photographable objects, animals, foods, places, jobs,
     sports, landscapes, weather/disasters, visible actions) -> keeps/refines photo.
   - Abstract / Grammar / Non-visual (abstract adjectives, adverbs, mental/relational
     verbs, grammar phrases, intangible nouns like subject, favourite, remember,
     share, convenient, traditional, get good marks) -> sets image: "".
2. For Concrete entries: builds meaning-aware Pixabay queries, fetches up to 4
   candidate photo URLs per entry (reusing scripts/.cache/pixabay_cache.json when
   available and respecting ~90 req/min), saves candidates to gitignored
   scripts/image_candidates.json, and compresses Candidate #1 to 360px WebP (q=75).
3. Cleans up orphan assets/img/*.webp files no longer referenced by any data file.
"""

import argparse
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
CANDIDATES_FILE = ROOT_DIR / "scripts" / "image_candidates.json"
ENV_FILE = ROOT_DIR / ".env"

DATA_FILES = [
    ("6", ROOT_DIR / "data-6.js"),
    ("7", ROOT_DIR / "data-7.js"),
    ("8", ROOT_DIR / "data-8.js"),
    ("9", ROOT_DIR / "data-9.js"),
]

PIXABAY_API = "https://pixabay.com/api/"
TARGET_WIDTH = 360
WEBP_QUALITY = 75
MIN_INTERVAL_SEC = 0.68
MIN_VALID_WEBP_BYTES = 500
CANDIDATES_PER_WORD = 4

# Explicitly concrete words/phrases (override abstract heuristics)
CONCRETE_EXACT = {
    "uniform", "look smart", "smart", "classmate", "school bag", "pencil case",
    "pencil sharpener", "compass", "calculator", "rubber", "notebook", "ruler",
    "boarding school", "international school", "secondary school", "lower secondary school",
    "private school", "playground", "library", "school library", "computer room",
    "swimming pool", "blackboard", "diary", "dictionary", "textbook", "workbook",
    "pen friend", "vase of flowers", "town house", "country house", "flat", "hall",
    "living room", "bedroom", "bathroom", "kitchen", "furniture", "sofa", "armchair",
    "cupboard", "wardrobe", "chest of drawers", "fridge", "dishwasher", "microwave",
    "air conditioner", "washing machine", "sink", "toilet", "shower", "bath",
    "ceiling fan", "lamp", "poster", "picture", "clock", "mirror", "curtain",
    "cushion", "rug", "carpet", "balcony", "garage", "garden", "attic", "basement",
    "cheek", "shoulder", "nose", "mouth", "eye", "eyes", "arm", "leg", "foot", "feet",
    "hand", "finger", "hair", "curly", "blonde", "glasses", "wear glasses",
    "build dollhouses", "horse riding", "making models", "collect coins",
    "collect teddy bears", "collect stamps", "do gardening", "do judo", "do yoga",
    "go jogging", "go cycling", "go boating", "do diy", "do puzzles", "surf the net",
    "message friends", "knitting kit", "knit", "fold paper", "origami",
    "countryside", "paddy field", "combine harvester", "load", "unload", "dry rice",
    "plough fields", "herd cattle", "milk cows", "feed pigs", "catch fish",
    "chess club", "sports club", "social media", "smartphone", "laptop", "tablet",
    "headphone", "headphones", "webcam", "microphone", "printer", "3d printer",
    "3d printing", "robot", "worker robot", "doctor robot", "space robot",
    "community", "suburb", "neighbourhood", "neighbour", "craft village",
    "handicraft", "artisan", "pottery", "clay", "speciality food", "tourist attraction",
    "downtown", "concrete jungle", "shopping mall", "construction site", "cafeteria",
    "green space", "traffic jam", "public transport", "zebra crossing", "traffic light",
    "pedestrian", "pavement", "flyover", "skytrain", "metro", "tram", "ferry",
    "planet earth", "solar system", "outer space", "orbit", "water bodies", "landform",
    "continent", "pole", "ecosystem", "rainforest", "coral reef", "sea turtle",
    "whale", "dolphin", "eagle", "zebra", "polar bear", "penguin", "panda",
    "national park", "waterfall", "mountain", "valley", "desert", "glacier",
    "island", "bay", "cave", "volcano", "volcanic eruption", "earthquake", "flood",
    "tornado", "tsunami", "landslide", "drought", "wildfire", "thunderstorm",
    "first aid", "emergency kit", "firefighter", "ambulance", "hospital", "medicine",
    "suncream", "sunburn", "lip balm", "lunch box", "red spots", "chapped lips",
    "fresh air", "bamboo dancing", "water puppetry", "lantern", "fireworks",
    "lucky money", "peach blossom", "apricot blossom", "kumquat tree", "banh chung",
    "sticky rice", "spring roll", "young rice", "stilt house", "terraced field",
    "communal house", "ethnic group", "gong", "flute", "violin", "guitar", "piano",
    "drum", "cinema", "theater", "art gallery", "museum", "pagoda", "temple",
    "cathedral", "palace", "castle", "tower", "bridge", "harbour", "airport",
    "train station", "bus stop", "market", "supermarket", "bakery", "bookstore",
    "pharmacy", "post office", "police station", "fire station", "factory",
    "solar panel", "wind turbine", "solar energy", "wind energy", "nuclear energy",
    "hydro power", "waterwheel", "electric car", "bicycle", "motorbike", "train",
    "aeroplane", "helicopter", "spaceship", "rocket", "satellite", "telescope",
    "microscope", "camera", "take photos", "painting", "sculpting", "statue",
    "wooden statue", "souvenir", "passport", "visa", "luggage", "suitcase",
    "tent", "campfire", "backpack", "sleeping bag", "map", "ticket", "air ticket",
    "hotel", "resort", "villa", "homestay", "beach", "coastline", "sunset", "sunrise",
    "watch the sunrise", "watch fireworks", "pick up rubbish", "pick up litter",
    "plant trees", "water plants", "recycle bottles", "waste paper", "waste sorting",
    "rubbish bin", "plastic bag", "water pollution", "air pollution", "noise pollution",
    "deforestation", "acid rain", "ice cream", "fast food", "green tea", "coffee",
    "lemonade", "mineral water", "winter melon juice", "orange juice", "salad",
    "noodles", "beef", "pork", "chicken", "seafood", "shrimp", "omelette", "sandwich",
    "pancake", "bread", "butter", "cheese", "vinegar", "pepper", "salt", "sugar",
    "onion", "garlic", "tomato", "potato", "carrot", "flour", "dough",
    "surgeon", "architect", "software engineer", "flight attendant", "mechanic",
    "chef", "waiter", "farmer", "teacher", "student", "nurse", "doctor", "dentist",
    "police officer", "pilot", "astronaut", "singer", "actor", "actress", "artist",
    "musician", "photographer", "journalist", "scientist", "engineer", "worker",
    "gardener", "tour guide", "cashier", "shopkeeper", "bartender", "delivery",
    "wedding", "wedding ceremony", "graduation", "birthday", "easter egg", "pumpkin",
    "christmas tree", "santa claus", "turkey", "mooncake", "lion dance",
    "winter skiing", "ice skating", "rock climbing", "surfing", "scuba diving",
    "snorkelling", "badminton", "table tennis", "football", "basketball", "volleyball",
    "tennis", "swimming", "boxing", "aerobics", "martial arts", "roller skating",
    "chess", "tug of war", "hide and seek", "marbles", "kite", "fly a kite",
    "umbrella", "raincoat", "waterproof coat", "warm clothes", "gloves", "scarf",
    "hat", "cap", "boots", "sneakers", "trainers", "jeans", "shirt", "t-shirt",
    "dress", "skirt", "jacket", "coat", "sunglasses", "jewellery", "necklace",
    "wallet", "coins", "banknote", "credit card", "voucher", "receipt", "price tag",
    "candle", "flashlight", "torch", "rope", "hammer", "scissors", "glue", "paint",
    "paintbrush", "broom", "mop", "bucket", "towel", "soap", "toothbrush", "toothpaste",
}

# Explicitly abstract / non-visual / grammatical phrases (must have image: "")
ABSTRACT_EXACT = {
    "subject", "favourite", "remember", "share", "convenient", "traditional",
    "get good marks", "hobby", "free time", "leisure time", "healthy habit",
    "health problem", "appearance", "personality", "physical", "mental",
    "well-balanced", "priority", "goal", "duty", "humour", "secure", "experienced",
    "feedback", "professional", "ordinary", "happiness", "express", "knowledge",
    "experience", "advantage", "disadvantage", "opinion", "advice", "permission",
    "responsibility", "equality", "variety", "confidence", "creativity",
    "imagination", "patience", "tolerance", "empathy", "friendship", "relationship",
    "education", "information", "entertainment", "facility", "facilities",
    "schedule", "manage time", "accomplish", "assignment", "due date", "deadline",
    "stress", "pressure", "peer pressure", "anxiety", "depression", "loneliness",
    "bullying", "depend on", "cope with", "deal with", "focus on", "be proud of",
    "be good at", "be fond of", "be keen on", "be interested in", "be aware of",
    "keep a secret", "keep in touch", "listen to", "help with", "get up early",
    "not far from", "hang out", "get around", "stay healthy", "stay in shape",
    "put on weight", "lose weight", "improve memory", "reduce stress", "get enough sleep",
    "solve problems", "make a decision", "pay attention", "take part in", "look forward to",
    "get on with", "pass down", "find out", "turn down", "turn on", "turn off",
    "look after", "look through", "check out", "come back", "go out", "go outside",
    "write down", "log on to", "trust", "unsociable", "sociable", "outgoing",
    "talkative", "shy", "polite", "impolite", "rude", "kind", "friendly", "unfriendly",
    "helpful", "active", "creative", "confident", "hard-working", "patient",
    "careful", "careless", "clever", "intelligent", "serious", "funny", "boring",
    "exciting", "interesting", "amazing", "wonderful", "fantastic", "terrible",
    "awful", "horrible", "delicious", "tasty", "popular", "famous", "well-known",
    "modern", "ancient", "historic", "historical", "cultural", "natural",
    "environmental", "global", "local", "national", "international", "public",
    "private", "personal", "social", "cultural", "economic", "educational",
    "similar", "different", "same", "various", "diverse", "unique", "special",
    "common", "normal", "usual", "unusual", "rare", "scarce", "abundant",
    "essential", "necessary", "important", "vital", "major", "minor", "main",
    "primary", "secondary", "basic", "advanced", "simple", "complex", "complicated",
    "easy", "difficult", "hard", "impossible", "possible", "likely", "unlikely",
    "safe", "dangerous", "harmful", "harmless", "useful", "useless", "effective",
    "efficient", "productive", "successful", "unsuccessful", "worth", "valuable",
    "precious", "cheap", "expensive", "affordable", "free", "available",
    "accessible", "inconvenient", "comfortable", "uncomfortable", "peaceful",
    "quiet", "noisy", "crowded", "congested", "empty", "full", "spacious",
    "narrow", "wide", "huge", "enormous", "tiny", "giant", "massive",
    "annual", "yearly", "monthly", "weekly", "daily", "recent", "current",
    "future", "past", "present", "temporary", "permanent", "sudden", "gradual",
    "violent", "gentle", "soft", "loud", "quiet", "high", "low", "fast", "slow",
    "quick", "early", "late", "long", "short", "far", "near", "close",
    "accept", "adopt", "affect", "afford", "agree", "allow", "annoy", "appear",
    "apply for", "appreciate", "argue with", "avoid", "behave", "believe",
    "belong", "benefit", "blame", "bother", "care", "cause", "celebrate",
    "challenge", "change", "choose", "claim", "collect", "combine", "compare",
    "compete", "complain", "concentrate", "concern", "conclude", "confirm",
    "connect", "consider", "consist", "contain", "continue", "contribute",
    "control", "convince", "create", "criticize", "decide", "decrease", "defend",
    "define", "delay", "delete", "deliver", "depend", "describe", "design",
    "destroy", "determine", "develop", "differ", "disagree", "disappear",
    "discover", "discuss", "dislike", "disturb", "divide", "doubt", "earn",
    "educate", "encourage", "enjoy", "ensure", "enter", "establish", "estimate",
    "evaluate", "examine", "exchange", "exist", "expect", "explain", "explore",
    "extend", "face", "fail", "fear", "feel", "forbid", "force", "forget",
    "forgive", "form", "gain", "gather", "generate", "guess", "guide", "handle",
    "happen", "harm", "hate", "hesitate", "hope", "identify", "ignore",
    "imagine", "impact", "implement", "imply", "import", "improve", "include",
    "increase", "indicate", "influence", "inform", "injure", "insist", "inspire",
    "install", "intend", "interact", "interest", "interrupt", "introduce",
    "invent", "invest", "investigate", "invite", "involve", "join", "judge",
    "keep", "lack", "last", "lead", "learn", "lend", "let", "limit", "link",
    "list", "lose", "love", "maintain", "manage", "matter", "mean", "measure",
    "mention", "mind", "miss", "notice", "obey", "observe", "obtain", "occur",
    "offer", "operate", "order", "organise", "organize", "overcome", "owe",
    "own", "participate", "pass", "pay", "perform", "permit", "persuade",
    "plan", "please", "pollute", "possess", "practise", "practice", "praise",
    "predict", "prefer", "prepare", "present", "preserve", "pretend", "prevent",
    "produce", "promise", "promote", "propose", "protect", "prove", "provide",
    "publish", "punish", "pursue", "realise", "realize", "receive", "recognise",
    "recognize", "recommend", "record", "recover", "reduce", "refer", "reflect",
    "refuse", "regret", "relate", "relax", "release", "rely", "remain",
    "remind", "remove", "rent", "repair", "repeat", "replace", "reply",
    "report", "represent", "require", "research", "reserve", "resist",
    "resolve", "respect", "respond", "result", "retain", "retire", "return",
    "reveal", "review", "revise", "reward", "risk", "rule", "satisfy",
    "save", "search", "seem", "select", "send", "sense", "separate", "serve",
    "settle", "shape", "solve", "sound", "specialise", "specialize", "spend",
    "spread", "stand", "state", "stay", "store", "strengthen", "succeed",
    "suffer", "suggest", "suit", "support", "suppose", "surprise", "survive",
    "suspect", "switch", "teach", "tend", "test", "thank", "think", "threaten",
    "train", "transfer", "transform", "translate", "treat", "try", "understand",
    "unite", "update", "upgrade", "use", "value", "vary", "visit", "volunteer",
    "wait", "wake", "warn", "waste", "wish", "wonder", "worry", "worth",
    "ability", "access", "accuracy", "achievement", "action", "activity",
    "addiction", "addition", "address", "age", "agreement", "aim", "alert",
    "alternative", "amount", "anger", "announcement", "answer", "anxiety",
    "apology", "application", "approach", "area", "argument", "arrangement",
    "article", "aspect", "atmosphere", "attempt", "attention", "attitude",
    "audience", "authority", "average", "awareness", "background", "balance",
    "barrier", "basis", "beauty", "behaviour", "behavior", "belief", "benefit",
    "biodiversity", "border", "brand", "break", "budget", "burden", "career",
    "case", "category", "cause", "celebration", "century", "ceremony",
    "challenge", "chance", "change", "character", "charity", "choice",
    "circumstance", "climate", "climate change", "clue", "code", "collection",
    "combination", "comfort", "command", "comment", "commerce", "commitment",
    "communication", "comparison", "competition", "complaint", "concept",
    "concern", "conclusion", "condition", "conflict", "confusion", "connection",
    "consequence", "conservation", "consideration", "contact", "content",
    "context", "contrast", "contribution", "control", "convenience",
    "conversation", "cooperation", "cost", "courage", "course", "crime",
    "crisis", "criticism", "culture", "curiosity", "custom", "tradition",
    "damage", "danger", "data", "date", "debate", "decade", "decision",
    "decline", "decoration", "decrease", "defeat", "defence", "defense",
    "definition", "degree", "delay", "demand", "democracy", "demonstration",
    "depth", "description", "desire", "destruction", "detail", "determination",
    "development", "device", "difference", "difficulty", "dilemma", "dimension",
    "direction", "disability", "disaster", "discipline", "discovery",
    "discussion", "disease", "disorder", "distance", "distribution",
    "diversity", "division", "doubt", "drama", "dream", "duration", "duty",
    "economy", "effect", "efficiency", "effort", "election", "element",
    "emotion", "emphasis", "employment", "encouragement", "end", "energy",
    "enforcement", "enthusiasm", "entry", "environment", "episode", "era",
    "error", "essay", "essence", "estimate", "ethics", "event", "evidence",
    "evolution", "exam", "examination", "example", "exception", "excitement",
    "excuse", "exercise", "existence", "expansion", "expectation", "expense",
    "experiment", "expert", "explanation", "exploration", "explosion",
    "expression", "extension", "extent", "face", "fact", "factor", "failure",
    "faith", "fame", "familiarity", "fashion", "fault", "fear", "feature",
    "feeling", "festival", "fiction", "field", "figure", "flavour", "flavor",
    "focus", "following", "force", "form", "format", "fortune", "foundation",
    "freedom", "frequency", "function", "fund", "gap", "generation", "gesture",
    "global warming", "good", "grade", "grammar", "gratitude", "greenhouse effect",
    "greeting", "growth", "guarantee", "guidance", "guilt", "habit", "harm",
    "harmony", "health", "height", "heritage", "hesitation", "hint", "history",
    "honesty", "honour", "honor", "hope", "horizon", "horror", "host", "hue",
    "humanity", "idea", "ideal", "identity", "idiom", "ignorance", "illness",
    "image", "impact", "importance", "impression", "improvement", "incident",
    "income", "increase", "independence", "index", "indication", "individual",
    "industry", "inequality", "infection", "influence", "ingredient",
    "initiative", "injury", "innovation", "input", "inquiry", "insight",
    "inspection", "inspiration", "instance", "instinct", "instruction",
    "insurance", "integration", "intelligence", "intention", "interaction",
    "interest", "interference", "interpretation", "interval", "intervention",
    "interview", "introduction", "invasion", "invention", "investment",
    "invitation", "involvement", "irony", "issue", "item", "itinerary",
    "job", "joke", "journey", "joy", "judgement", "judgment", "justice",
    "key", "kindness", "knowledge", "label", "lack", "language", "law",
    "layer", "layout", "leadership", "learning", "lecture", "legend",
    "length", "lesson", "level", "liberty", "lifestyle", "limit", "limitation",
    "line", "link", "list", "literature", "living", "load", "loan",
    "location", "logic", "longevity", "look", "loss", "love", "luck",
    "luxury", "magic", "majority", "manner", "mark", "marriage", "mass",
    "master", "match", "material", "matter", "meaning", "means", "measure",
    "measurement", "media", "medium", "memory", "mention", "mercy", "merit",
    "message", "method", "mind", "minimum", "minority", "miracle", "mistake",
    "mixture", "mode", "model", "moment", "mood", "moral", "motivation",
    "motive", "movement", "mystery", "myth", "name", "nation", "native",
    "nature", "necessity", "need", "neglect", "negotiation", "nerve",
    "network", "news", "noise", "norm", "note", "notice", "notion", "number",
    "nutrition", "object", "objection", "objective", "obligation", "observation",
    "obstacle", "occasion", "occupation", "occurrence", "odds", "offence",
    "offer", "operation", "opportunity", "opposition", "option", "order",
    "origin", "outcome", "output", "overview", "pace", "pain", "panic",
    "paradise", "parallel", "part", "participation", "passion", "past",
    "path", "pattern", "pause", "peace", "peak", "penalty", "percent",
    "percentage", "perception", "performance", "period", "permission",
    "personality", "perspective", "phenomenon", "philosophy", "phrase",
    "plan", "pleasure", "plenty", "plot", "point", "policy", "pollution",
    "popularity", "population", "portion", "position", "possibility",
    "potential", "poverty", "power", "practice", "praise", "prayer",
    "preference", "preparation", "presence", "pressure", "prestige",
    "prevention", "price", "pride", "principle", "privacy", "privilege",
    "problem", "procedure", "process", "product", "production", "profession",
    "profile", "profit", "program", "programme", "progress", "project",
    "promise", "promotion", "proof", "proportion", "proposal", "prospect",
    "protection", "protest", "provision", "psychology", "publicity",
    "purpose", "pursuit", "qualification", "quality", "quantity", "quarter",
    "question", "quote", "race", "range", "rank", "rate", "ratio",
    "reaction", "reading", "reality", "reason", "receipt", "recognition",
    "recommendation", "record", "recovery", "recreation", "reduction",
    "reference", "reflection", "reform", "regard", "regime", "region",
    "regret", "regulation", "relation", "relationship", "release", "relief",
    "religion", "remedy", "reminder", "replacement", "reply", "report",
    "reputation", "request", "requirement", "research", "reservation",
    "residence", "resistance", "resolution", "resource", "respect", "response",
    "rest", "restriction", "result", "retail", "retirement", "return",
    "revenge", "revenue", "review", "revision", "revolution", "reward",
    "rhythm", "right", "risk", "ritual", "role", "romance", "routine",
    "rule", "rumour", "rumor", "rush hour", "safety", "salary", "sale",
    "sample", "satisfaction", "savings", "scale", "scandal", "scene",
    "schedule", "scheme", "scholarship", "science", "scope", "score",
    "search", "season", "secret", "section", "sector", "security",
    "selection", "self", "sense", "sentence", "separation", "sequence",
    "series", "service", "session", "setting", "settlement", "shade",
    "shadow", "shame", "shape", "shift", "shock", "shortage", "sight",
    "sign", "signal", "significance", "silence", "similarity", "sin",
    "situation", "size", "skill", "sleep", "slogan", "smell", "smile",
    "society", "software", "solution", "sort", "soul", "sound", "source",
    "space", "species", "speech", "speed", "spell", "spirit", "sport",
    "spot", "stability", "stage", "standard", "start", "state", "statement",
    "status", "step", "story", "strategy", "strength", "stress", "strike",
    "structure", "struggle", "study", "stuff", "style", "subject",
    "substance", "substitute", "success", "suffering", "suggestion",
    "summary", "supply", "support", "surface", "surprise", "survey",
    "survival", "suspicion", "symbol", "sympathy", "symptom", "system",
    "tactic", "talent", "target", "task", "taste", "tax", "technique",
    "technology", "temper", "temperature", "tendency", "tension", "term",
    "terror", "test", "theme", "theory", "therapy", "thing", "thought",
    "threat", "thrill", "tide", "time", "timing", "tip", "title", "tone",
    "topic", "total", "touch", "tour", "tourism", "trace", "track", "trade",
    "tragedy", "trait", "transfer", "transition", "translation", "transport",
    "treasure", "treatment", "trend", "trial", "trick", "trip", "trouble",
    "trust", "truth", "turn", "type", "uncertainty", "understanding",
    "unemployment", "union", "unit", "unity", "universe", "university",
    "update", "urbanisation", "urbanization", "usage", "use", "user",
    "utility", "vacation", "value", "variation", "variety", "version",
    "victory", "view", "viewpoint", "violence", "virtue", "vision",
    "visit", "vocabulary", "voice", "volume", "vote", "wage", "war",
    "warning", "wealth", "weather", "web", "website", "weight", "welcome",
    "welfare", "well-being", "will", "wisdom", "wish", "witness", "wonder",
    "word", "work", "world", "worry", "worship", "worth", "wound", "youth",
    "zone",
}

ABSTRACT_SUFFIXES = (
    "tion", "sion", "ment", "ness", "ity", "ship", "ance", "ence", "ism",
    "ology", "able", "ible", "ous", "ive", "less", "fully", "less", "wards",
)

VI_ABSTRACT_PREFIXES = (
    "sự ", "tính ", "lòng ", "nỗi ", "mối ", "tình trạng ", "khả năng ",
    "mức độ ", "quá trình ", "ý thức ", "quan điểm ", "ý kiến ", "cảm giác ",
    "thuộc về ", "mang tính ", "liên quan ", "không thể ", "có thể ", "hầu như ",
    "hoàn toàn ", "một cách ", "thường xuyên ", "trở nên ", "dường như ",
)

VI_ABSTRACT_KEYWORDS = (
    "yêu thích", "ghi nhớ", "chia sẻ", "thuận tiện", "bất tiện", "truyền thống",
    "đạt điểm cao", "môn học", "sở thích", "thời gian rảnh", "giờ rảnh",
    "tự hào", "cân bằng", "ưu tiên", "mục tiêu", "nghĩa vụ", "hài hước",
    "nhận xét", "phản hồi", "kiến thức", "kinh nghiệm", "trải nghiệm",
    "cơ hội", "thách thức", "giải pháp", "nguyên nhân", "hậu quả", "kết quả",
    "lợi ích", "tác động", "ảnh hưởng", "trách nhiệm", "bình đẳng", "đa dạng",
    "chất lượng", "số lượng", "tần suất", "phương pháp", "chiến lược",
    "thói quen", "căng thẳng", "áp lực", "hạnh phúc", "tự tin", "kiên nhẫn",
    "sáng tạo", "nhàm chán", "thú vị", "quan trọng", "cần thiết", "tương tự",
    "khác biệt", "phổ biến", "nguy hiểm", "hữu ích", "vô ích", "khó khăn",
    "thuận lợi", "bất lợi", "bài tập lớn", "hạn chót", "ngày đến hạn",
    "hòa đồng", "giữ bí mật", "giữ liên lạc", "cố gắng", "tập trung",
    "quản lý", "cải thiện", "phát triển", "khuyến khích", "thuyết phục",
    "tôn trọng", "đánh giá", "so sánh", "lựa chọn", "quyết định",
)

# Concrete-friendly meaning-aware queries
CURATED_CONCRETE_QUERIES = {
    "uniform": "school uniform students",
    "look smart": "neat student uniform",
    "smart": "neat student uniform",
    "rubber": "pencil eraser stationery",
    "compass_math": "math drawing compass",
    "compass_nav": "navigation compass map",
    "classmate": "students friends classroom",
    "school bag": "school backpack books",
    "pencil case": "pencil case stationery",
    "pencil sharpener": "pencil sharpener stationery",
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
    "blackboard": "classroom chalkboard teacher",
    "vase of flowers": "flowers in glass vase",
    "pen friend": "writing letter pen paper",
    "hobby": "creative hobbies painting",
    "build dollhouses": "miniature wooden dollhouse",
    "horse riding": "horseback riding outdoor",
    "making models": "building airplane scale model",
    "collect coins": "old coins collection",
    "collect teddy bears": "teddy bear plush toys",
    "collect stamps": "postage stamps collection",
    "do gardening": "gardening watering flowers",
    "do judo": "judo martial arts kids",
    "do yoga": "yoga exercise mat",
    "go jogging": "person jogging park trail",
    "go cycling": "cycling bicycle park path",
    "go boating": "rowing wooden boat lake",
    "do diy": "diy craft workshop tools",
    "do puzzles": "jigsaw puzzle pieces",
    "surf the net": "person using laptop desk",
    "message friends": "texting smartphone chat",
    "knitting kit": "knitting wool yarn needles",
    "knit": "knitting scarf yarn needles",
    "fold paper": "folding paper origami hands",
    "origami": "colorful origami paper crane",
    "countryside": "green countryside rice fields",
    "paddy field": "green rice paddy field asia",
    "combine harvester": "combine harvester wheat field",
    "plough fields": "tractor ploughing farm field",
    "herd cattle": "herding cows green pasture",
    "milk cows": "dairy cow farm milking",
    "feed pigs": "farm pigs feeding barn",
    "catch fish": "fisherman catching fish net",
    "community": "neighborhood community volunteers",
    "suburb": "suburban residential neighborhood",
    "neighbourhood": "friendly suburban street",
    "neighbour": "neighbors talking outdoors",
    "craft village": "pottery ceramic handmade craft",
    "handicraft": "woven bamboo basket handicraft",
    "artisan": "pottery artisan shaping clay",
    "pottery": "ceramic pottery wheel clay",
    "speciality food": "vietnamese traditional dish food",
    "tourist attraction": "famous landmark tourists travel",
    "downtown": "modern downtown city skyline",
    "concrete jungle": "dense city skyscrapers",
    "shopping mall": "modern indoor shopping mall",
    "construction site": "construction crane building site",
    "cafeteria": "school cafeteria dining trays",
    "green space": "city park green trees",
    "traffic jam": "busy city traffic jam cars",
    "public transport": "city public bus metro train",
    "planet earth": "planet earth space view",
    "solar system": "solar system planets space",
    "outer space": "outer space galaxy stars",
    "orbit": "planet earth orbit space",
    "water bodies": "ocean river lake landscape",
    "landform": "mountain valley landform nature",
    "continent": "world map globe continents",
    "pole": "arctic glacier icebergs pole",
    "ecosystem": "forest river green ecosystem",
    "sea turtle": "sea turtle swimming underwater",
    "water pollution": "polluted river plastic waste",
    "air pollution": "factory smoke air pollution",
    "noise pollution": "busy city traffic cars",
    "deforestation": "cut tree stumps forest",
    "recycle bottles": "recycling plastic bottles bin",
    "pick up litter": "volunteers picking up park trash",
    "pick up rubbish": "volunteers picking up park trash",
    "plant trees": "planting young tree soil",
    "water plants": "watering garden plants",
    "suncream": "applying sunscreen lotion beach",
    "lip balm": "lip balm skincare",
    "lunch box": "healthy bento lunch box",
    "first aid": "first aid medical kit",
    "emergency kit": "emergency flashlight medical kit",
    "bamboo dancing": "traditional bamboo dance festival",
    "water puppetry": "traditional water puppet theater",
    "stilt house": "wooden stilt house mountain",
    "terraced field": "green terraced rice fields",
    "lantern": "colorful glowing paper lanterns",
    "fireworks": "night sky fireworks celebration",
    "lucky money": "red envelopes lunar new year",
    "solar energy": "solar panels sunlight roof",
    "wind energy": "wind turbines green hill",
    "nuclear energy": "nuclear power plant cooling",
    "hydro power": "hydroelectric dam water",
    "3d printer": "3d printer printing object",
    "3d printing": "3d printer printing object",
    "surgeon": "doctor surgeon hospital operating",
    "architect": "architect blueprint desk model",
    "software engineer": "programmer coding computer monitor",
    "flight attendant": "airline flight attendant cabin",
    "fresh air": "mountain forest morning fresh air",
    "chapped lips": "winter cold scarf face",
    "red spots": "skin rash allergy spot",
    "environmental protection": "planting green trees nature protection",
}

UNIT_THEME_QUERIES = {
    "school": "school classroom stationery",
    "home": "home house interior",
    "people": "student person smiling",
    "city_travel": "city street travel",
    "nature_green": "nature forest landscape",
    "festivals_culture": "traditional festival lantern",
    "tech_space": "modern technology computer",
    "food": "food dish cooking",
    "work_future": "office career workplace",
}


def load_env_key() -> str:
    k = os.environ.get("PIXABAY_API_KEY", "").strip()
    if k:
        return k
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text(encoding="utf8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            name, val = line.split("=", 1)
            if name.strip() == "PIXABAY_API_KEY":
                return val.strip().strip('"').strip("'")
    return ""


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


def clean_english_phrase(word: str) -> str:
    w = normalize_text(word)
    w = re.sub(r"\([^)]*\)", " ", w)
    w = w.replace("/", " ").replace("...", " ").replace("-", " ")
    w = re.sub(r"^to\s+", "", w)
    return re.sub(r"\s+", " ", w).strip()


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
    return "people"


def is_concrete_vocab(word: str, meaning: str) -> bool:
    w_norm = normalize_text(word)
    w_clean = clean_english_phrase(word)
    m_norm = normalize_text(meaning)

    if w_norm in ABSTRACT_EXACT or w_clean in ABSTRACT_EXACT:
        return False
    if w_norm in CONCRETE_EXACT or w_clean in CONCRETE_EXACT:
        return True

    # Adverbs ending in -ly (not concrete nouns like butterfly/jelly/family/belly)
    non_adverb_ly = {"butterfly", "dragonfly", "jelly", "belly", "family", "rally", "ally", "supply", "reply", "italy"}
    tokens = re.findall(r"[a-z]+", w_clean)
    if len(tokens) == 1 and tokens[0].endswith("ly") and tokens[0] not in non_adverb_ly:
        return False

    # Multi-word grammatical or copular phrases
    if re.match(r"^(be|get|have|make|feel|seem|become|keep|not|too|enough|so|such|prefer|used to|in order|according|instead|because)\b", w_clean):
        # Allow clear concrete expressions like "have school lunch", "get a haircut", "make pottery"
        if not any(kw in w_clean for kw in ("lunch", "breakfast", "dinner", "haircut", "pottery", "models", "dollhouse", "photos", "snowman", "fire")):
            return False

    # Vietnamese abstract meaning checks
    if any(m_norm.startswith(pref) for pref in VI_ABSTRACT_PREFIXES):
        return False
    if any(kw in m_norm for kw in VI_ABSTRACT_KEYWORDS):
        return False

    # Single-word abstract suffix heuristic
    if len(tokens) == 1 and tokens[0].endswith(ABSTRACT_SUFFIXES):
        return False

    return True


def make_image_slug(word: str, meaning: str, slug_to_key: dict) -> str:
    w_norm = normalize_text(word)
    m_norm = normalize_text(meaning)
    item_key = f"{w_norm}||{m_norm}"

    ascii_text = unicodedata.normalize("NFKD", w_norm).encode("ascii", "ignore").decode("ascii")
    base = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-") or "vocab"
    if len(base) > 68:
        base = base[:60].rstrip("-") + "-" + hashlib.sha1(w_norm.encode("utf8")).hexdigest()[:5]

    existing = slug_to_key.get(base)
    if existing is None or existing == item_key:
        slug_to_key[base] = item_key
        return base

    alt = f"{base}-{hashlib.sha1(item_key.encode('utf8')).hexdigest()[:4]}"
    slug_to_key[alt] = item_key
    return alt


def build_concrete_queries(word: str, meaning: str, theme: str):
    w_norm = normalize_text(word)
    w_clean = clean_english_phrase(word)
    m_norm = normalize_text(meaning)

    queries = []

    def push(q):
        q_clean = re.sub(r"\s+", " ", q.strip())
        if len(q_clean) > 100:
            q_clean = q_clean[:100].rsplit(" ", 1)[0]
        if q_clean and q_clean not in queries:
            queries.append(q_clean)

    # Disambiguation by Vietnamese meaning
    if ("com-pa" in m_norm or "compa" in m_norm) and "compass" in w_norm:
        push(CURATED_CONCRETE_QUERIES["compass_math"])
    elif "la bàn" in m_norm and "compass" in w_norm:
        push(CURATED_CONCRETE_QUERIES["compass_nav"])
    elif ("tẩy" in m_norm or "gôm" in m_norm) and "rubber" in w_norm:
        push(CURATED_CONCRETE_QUERIES["rubber"])
    elif "nhà máy" in m_norm and "plant" in w_norm:
        push("industrial factory plant building")
    elif ("suối" in m_norm or "lò xo" in m_norm) and "spring" in w_norm:
        push("mountain water spring stream")
    elif "vở kịch" in m_norm and "play" in w_norm:
        push("theater stage drama play")

    if w_norm in CURATED_CONCRETE_QUERIES:
        push(CURATED_CONCRETE_QUERIES[w_norm])
    if w_clean in CURATED_CONCRETE_QUERIES:
        push(CURATED_CONCRETE_QUERIES[w_clean])

    if w_clean:
        push(w_clean)
        tokens = [t for t in re.findall(r"[a-z0-9]+", w_clean) if len(t) >= 3]
        if len(tokens) == 1:
            hint = UNIT_THEME_QUERIES.get(theme, "object").split()[0]
            push(f"{tokens[0]} {hint}")
        elif len(tokens) >= 2:
            push(" ".join(tokens[-2:]))

    return queries


class PixabayClient:
    def __init__(self, api_key: str, cache: dict):
        self.api_key = api_key
        self.cache = cache
        self.last_call_ts = 0.0
        self.api_calls = 0

    def search(self, query: str, min_hits: int = 1):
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
            req = urllib.request.Request(url, headers={"User-Agent": "VocabGrammarArena/5.2"})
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
                            "previewURL": h.get("previewURL") or h.get("webformatURL"),
                            "webformatURL": h.get("webformatURL") or h.get("previewURL"),
                            "url": h.get("webformatURL") or h.get("previewURL"),
                            "tags": h.get("tags", ""),
                        }
                        for h in (body.get("hits") or [])
                        if h.get("webformatURL") or h.get("previewURL")
                    ]
                    q_cache[q_key] = hits
                    return hits
            except urllib.error.HTTPError as err:
                if err.code == 429:
                    time.sleep(30)
                    continue
                if err.code in (400, 401, 403):
                    raise RuntimeError(f"Pixabay HTTP {err.code}: {err.read().decode('utf8', errors='ignore')}")
                time.sleep(1.5 * attempt)
            except Exception:
                time.sleep(1.5 * attempt)

        q_cache[q_key] = []
        return []


def download_and_save_webp(image_url: str, out_path: Path) -> int:
    for attempt in range(1, 4):
        try:
            req = urllib.request.Request(image_url, headers={"User-Agent": "VocabGrammarArena/5.2"})
            with urllib.request.urlopen(req, timeout=25) as resp:
                raw_bytes = resp.read()
            with Image.open(io.BytesIO(raw_bytes)) as img:
                img = ImageOps.exif_transpose(img)
                if img.mode == "RGBA":
                    bg = Image.new("RGB", img.size, (255, 255, 255))
                    bg.paste(img, mask=img.split()[3])
                    img = bg
                elif img.mode != "RGB":
                    img = img.convert("RGB")
                w, h = img.size
                if h > 0 and (w / h) > 1.85:
                    target_w = int(h * 1.65)
                    left = max(0, (w - target_w) // 2)
                    img = img.crop((left, 0, left + target_w, h))
                    w, h = img.size
                if w > TARGET_WIDTH:
                    new_h = max(1, round(h * (TARGET_WIDTH / w)))
                    img = img.resize((TARGET_WIDTH, new_h), Image.Resampling.LANCZOS)
                tmp = out_path.with_suffix(".webp.tmp")
                img.save(tmp, format="WEBP", quality=WEBP_QUALITY, method=4)
                sz = tmp.stat().st_size
                if sz < MIN_VALID_WEBP_BYTES:
                    raise RuntimeError("WebP too small")
                os.replace(tmp, out_path)
                return sz
        except Exception as exc:
            last_err = exc
            time.sleep(1.0 * attempt)
    raise RuntimeError(f"Failed WebP {image_url}: {last_err}")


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
    parser = argparse.ArgumentParser()
    parser.add_argument("--classify-only", action="store_true", help="Print Concrete/Abstract breakdown without API calls or edits")
    args = parser.parse_args()

    parsed_files = []
    slug_to_key = {}
    total_vocab = 0
    concrete_count = 0
    abstract_count = 0
    low_units = []

    for grade, path in DATA_FILES:
        header, prefix, data = parse_data_file(path, grade)
        for u in data["units"]:
            u_conc = 0
            u_abs = 0
            for v in u["vocab"]:
                total_vocab += 1
                is_conc = is_concrete_vocab(v["word"], v["meaning"])
                v["_v52_concrete"] = is_conc
                v["_v52_slug"] = make_image_slug(v["word"], v["meaning"], slug_to_key)
                if is_conc:
                    concrete_count += 1
                    u_conc += 1
                else:
                    abstract_count += 1
                    u_abs += 1
            if u_conc < 4:
                low_units.append((grade, u["id"], u["title"], u_conc, u_abs))
        parsed_files.append((grade, path, header, prefix, data))

    print(f"Classification summary: total={total_vocab}, concrete={concrete_count} ({concrete_count*100//total_vocab}%), abstract={abstract_count} ({abstract_count*100//total_vocab}%)")
    if low_units:
        print(f"Units with < 4 concrete words ({len(low_units)}):")
        for row in low_units:
            print(" ", row)
    else:
        print("All 64 Units & Reviews have >= 4 concrete words!")

    if args.classify_only:
        for grade, _, _, _, data in parsed_files:
            u0 = data["units"][0]
            print(f"\nSample Grade {grade} {u0['id']}:")
            for v in u0["vocab"][:15]:
                tag = "CONCRETE" if v["_v52_concrete"] else "ABSTRACT"
                print(f"  [{tag:8s}] {v['word']} ({v['meaning']})")
        return

    api_key = load_env_key()
    if not api_key:
        print("ERROR: PIXABAY_API_KEY not found in env or .env", file=sys.stderr)
        sys.exit(1)

    IMG_DIR.mkdir(parents=True, exist_ok=True)
    cache = load_cache()
    item_cache = cache.setdefault("items", {})
    client = PixabayClient(api_key, cache)

    candidates_by_vocab_id = {}
    used_hit_ids_by_unit = {}
    processed_concrete = 0
    redownloaded = 0
    kept_webp = 0

    try:
        for grade, path, header, prefix, data in parsed_files:
            for u in data["units"]:
                theme = pick_unit_theme(u["id"], u["title"], u.get("topic", ""))
                unit_used = used_hit_ids_by_unit.setdefault(u["id"], set())
                for v in u["vocab"]:
                    is_conc = v.pop("_v52_concrete")
                    slug = v.pop("_v52_slug")

                    if not is_conc:
                        v["image"] = ""
                        v["visualDirect"] = False
                        continue

                    processed_concrete += 1
                    item_key = f"{normalize_text(v['word'])}||{normalize_text(v['meaning'])}"
                    queries = build_concrete_queries(v["word"], v["meaning"], theme)

                    # Gather up to 4 candidate photos
                    collected = []
                    seen_hit_ids = set()
                    primary_query = queries[0] if queries else clean_english_phrase(v["word"])
                    for q_str in queries:
                        hits = client.search(q_str)
                        for h in hits:
                            hid = h.get("id")
                            if hid in seen_hit_ids:
                                continue
                            seen_hit_ids.add(hid)
                            collected.append({
                                "id": hid,
                                "previewURL": h.get("previewURL") or h.get("url"),
                                "webformatURL": h.get("webformatURL") or h.get("url"),
                                "tags": h.get("tags", ""),
                            })
                            if len(collected) >= CANDIDATES_PER_WORD:
                                break
                        if len(collected) >= CANDIDATES_PER_WORD:
                            break

                    if not collected:
                        v["image"] = ""
                        v["visualDirect"] = False
                        continue

                    # Candidate #1 (prefer unused hit inside unit)
                    cand1 = next((c for c in collected if c["id"] not in unit_used), collected[0])
                    # Put chosen cand1 at index 0 of candidate list
                    ordered_candidates = [cand1] + [c for c in collected if c["id"] != cand1["id"]]
                    ordered_candidates = ordered_candidates[:CANDIDATES_PER_WORD]

                    unit_used.add(cand1["id"])
                    candidates_by_vocab_id[v["id"]] = {
                        "word": v["word"],
                        "meaning": v["meaning"],
                        "slug": slug,
                        "query": primary_query,
                        "candidates": ordered_candidates,
                    }

                    out_path = IMG_DIR / f"{slug}.webp"
                    prev_meta = item_cache.get(item_key, {})
                    same_hit = (
                        prev_meta.get("hit_id") == cand1["id"]
                        and out_path.exists()
                        and out_path.stat().st_size > MIN_VALID_WEBP_BYTES
                    )
                    if same_hit:
                        kept_webp += 1
                    else:
                        download_and_save_webp(cand1["webformatURL"], out_path)
                        redownloaded += 1

                    item_cache[item_key] = {
                        "slug": slug,
                        "hit_id": cand1["id"],
                        "query": primary_query,
                        "direct": True,
                    }
                    v["image"] = f"assets/img/{slug}.webp"
                    v["visualDirect"] = True

                    if processed_concrete % 50 == 0:
                        save_cache(cache)
                        print(
                            f"  Progress concrete={processed_concrete}/{concrete_count} | "
                            f"api_calls={client.api_calls} | kept={kept_webp}, updated={redownloaded}",
                            flush=True,
                        )
    finally:
        save_cache(cache)

    # Save candidate pool to gitignored scripts/image_candidates.json
    CANDIDATES_FILE.write_text(json.dumps(candidates_by_vocab_id, ensure_ascii=False, indent=2), encoding="utf8")
    print(f"Wrote {len(candidates_by_vocab_id)} candidate entries to {CANDIDATES_FILE.name}")

    # Collect referenced image paths & write updated data-6.js .. data-9.js
    referenced_relpaths = set()
    for grade, path, header, prefix, data in parsed_files:
        for u in data["units"]:
            for v in u["vocab"]:
                if v.get("image"):
                    referenced_relpaths.add(v["image"])
        write_data_file(path, header, prefix, data)
        print(f"Updated {path.name}")

    # Clean up orphan WebPs in assets/img/
    deleted_orphans = 0
    remaining_bytes = 0
    remaining_files = 0
    for p in IMG_DIR.glob("*.webp"):
        rel = f"assets/img/{p.name}"
        if rel not in referenced_relpaths:
            p.unlink()
            deleted_orphans += 1
        else:
            remaining_files += 1
            remaining_bytes += p.stat().st_size

    mb = remaining_bytes / (1024 * 1024)
    print(
        f"SUCCESS v5.2: concrete={processed_concrete}, abstract={abstract_count}, "
        f"kept_webp={kept_webp}, redownloaded_webp={redownloaded}, "
        f"deleted_orphan_webps={deleted_orphans}, active_webps={remaining_files} ({mb:.2f} MB), "
        f"api_calls={client.api_calls}"
    )


if __name__ == "__main__":
    main()
