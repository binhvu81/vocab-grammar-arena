#!/usr/bin/env python3
"""
Enrich all vocabulary items across data-6.js .. data-9.js with verified
Twemoji SVG v15.1.0 illustrations (`visual`, `image`, `visualDirect`).

Features:
- Multi-tier semantic mapping (exact phrase -> English tokens -> Vietnamese meaning -> unit theme).
- Per-unit diversity: avoids repeating the same SVG inside the same unit.
- Live HTTP verification of 100% unique Twemoji SVG URLs before writing (0 broken URLs / 0 404s).
- `--verify-only` mode to validate existing data-*.js files without editing.
"""

import argparse
import concurrent.futures
import json
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_FILES = [
    ("6", ROOT_DIR / "data-6.js"),
    ("7", ROOT_DIR / "data-7.js"),
    ("8", ROOT_DIR / "data-8.js"),
    ("9", ROOT_DIR / "data-9.js"),
]
TWEMOJI_BASE = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg"

# Exact English phrase/word -> ordered candidate emojis (first unused in unit is picked)
EXACT_MAP = {
    # School & Study
    "uniform": ["👔", "👕", "🧥"],
    "look smart": ["😎", "✨", "👔"],
    "subject": ["📚", "📖", "📝"],
    "favourite": ["❤️", "⭐", "🥰"],
    "classmate": ["🧑‍🤝‍🧑", "👦", "👧"],
    "school bag": ["🎒", "👜"],
    "pencil case": ["✏️", "🖍️", "🖊️"],
    "pencil sharpener": ["✏️", "🔪", "📐"],
    "compass": ["🧭", "📐", "📏"],
    "calculator": ["🧮", "🔢", "💻"],
    "rubber": ["🧽", "✏️"],
    "notebook": ["📓", "📒", "📔"],
    "ruler": ["📏", "📐"],
    "boarding school": ["🏫", "🛏️", "🎒"],
    "international school": ["🌐", "🏫", "🎓"],
    "secondary school": ["🏫", "🎒", "📘"],
    "lower secondary school": ["🏫", "📘", "🎓"],
    "private school": ["🏫", "🎓", "📘"],
    "playground": ["🛝", "🎡", "⚽"],
    "library": ["🏛️", "📚", "📖"],
    "school library": ["📚", "🏛️", "📖"],
    "computer room": ["🖥️", "💻", "⌨️"],
    "swimming pool": ["🏊", "🌊", "💧"],
    "art": ["🎨", "🖌️", "🖼️"],
    "history": ["🏺", "📜", "🏛️"],
    "science": ["🔬", "🧪", "🧬"],
    "biology": ["🧬", "🔬", "🌱"],
    "physical education": ["🏃", "⚽", "🏋️"],
    "information technology": ["💻", "🖥️", "⌨️"],
    "algebra": ["📐", "➕", "🔢"],
    "put on": ["👕", "🧥", "👟"],
    "do homework": ["📝", "📖", "✏️"],
    "do exercise": ["🏋️", "🤸", "🏃"],
    "have school lunch": ["🍱", "🥗", "🍎"],
    "play football": ["⚽", "🥅", "👟"],
    "play the piano": ["🎹", "🎶", "🎵"],
    "play the guitar": ["🎸", "🎶", "🎵"],
    "play the violin": ["🎻", "🎶", "🎵"],
    "study new words": ["🔤", "📖", "🧠"],
    "ride a bicycle": ["🚲", "🚴", "🪖"],
    "ride a bike": ["🚲", "🚴", "🛣️"],
    "walk to school": ["🚶", "👟", "🏫"],
    "get good marks": ["💯", "🏆", "⭐"],
    "break time": ["🔔", "🛝", "☕"],
    "remember": ["🧠", "💭", "💡"],
    "blackboard": ["🧑‍🏫", "📝", "🏫"],
    "diary": ["📔", "✍️", "📅"],
    "pen friend": ["✉️", "🧑‍🤝‍🧑", "🌍"],
    "timetable": ["📅", "⏰", "📘"],
    "school garden": ["🌻", "🌱", "🪴"],
    "school gym": ["🏀", "🏋️", "🤸"],
    "science lab": ["🧪", "🔬", "⚗️"],
    "laboratory": ["🔬", "🧪", "⚗️"],
    "school canteen": ["🍽️", "🍱", "🥪"],
    "staffroom": ["☕", "🏫", "📋"],
    "school facilities": ["🏫", "🖥️", "🏟️"],
    "entrance exam": ["📝", "🎓", "🔑"],
    "midterm test": ["📄", "✏️", "📊"],
    "final exam": ["📝", "🎓", "💯"],
    "gifted student": ["🌟", "🎓", "🧠"],
    "projector": ["📽️", "🖥️", "🏫"],
    "learning resources": ["📚", "💻", "🎧"],
    "primary student": ["👧", "🎒", "✏️"],
    "school club": ["🎭", "🏆", "🤝"],
    "arts and crafts": ["🎨", "✂️", "🧶"],
    "chess club": ["♟️", "🧠", "🏆"],
    "language club": ["🗣️", "🌍", "📖"],
    "sports club": ["⚽", "🏀", "🏅"],
    "counsellor": ["🧑‍⚕️", "💬", "🤝"],
    "assignment": ["📑", "📝", "💻"],
    "due date": ["📅", "⏰", "📌"],
    "deadline": ["⏳", "📅", "🔔"],
    "take notes": ["🗒️", "✍️", "✏️"],
    "textbook": ["📘", "📚", "📖"],
    "dictionary": ["📕", "🔤", "📖"],
    "vocabulary": ["🔤", "📝", "📚"],
    "grammar": ["📐", "✍️", "📖"],
    "learn by rote": ["🔁", "📝", "🧠"],
    "learn by heart": ["❤️", "🧠", "📖"],
    "fail an exam": ["📉", "😢", "📝"],
    "pass an exam": ["🎓", "✅", "🎉"],

    # House, Furniture & Rooms
    "town house": ["🏘️", "🏠", "🚪"],
    "country house": ["🏡", "🌳", "🌻"],
    "flat": ["🏢", "🏠", "🛋️"],
    "apartment": ["🏢", "🛋️", "🪟"],
    "cottage": ["🏡", "🌿", "🪵"],
    "villa": ["🏰", "🏡", "🌴"],
    "hall": ["🚪", "🪜", "🏠"],
    "living room": ["🛋️", "📺", "🪴"],
    "bedroom": ["🛏️", "😴", "🛋️"],
    "bathroom": ["🛁", "🚿", "🪥"],
    "kitchen": ["🍳", "🍽️", "🧊"],
    "furniture": ["🪑", "🛋️", "🛏️"],
    "sofa": ["🛋️", "🪑", "🏠"],
    "armchair": ["🪑", "🛋️", "📖"],
    "cupboard": ["🗄️", "🥣", "🍽️"],
    "sink": ["🚰", "🧼", "💧"],
    "dishwasher": ["🍽️", "🫧", "✨"],
    "fridge": ["🧊", "🥛", "🍎"],
    "chest of drawers": ["🗄️", "👕", "🧦"],
    "wardrobe": ["👗", "🧥", "🗄️"],
    "bookshelf": ["📚", "🪵", "📖"],
    "lamp": ["💡", "🛋️", "🔆"],
    "oil lamp": ["🪔", "🔥", "💡"],
    "toilet": ["🚽", "🧻", "🚿"],
    "shower": ["🚿", "💧", "🧼"],
    "pillow": ["🛏️", "😴", "☁️"],
    "ceiling fan": ["🌀", "💨", "🏠"],
    "department store": ["🏬", "🛍️", "💳"],
    "in front of": ["⬆️", "👀", "📍"],
    "behind": ["⬇️", "🫥", "📍"],
    "between": ["↔️", "⚖️", "📍"],
    "next to": ["➡️", "🤝", "📍"],
    "under": ["⏬", "📦", "📍"],
    "on the wall": ["🖼️", "🕒", "🧱"],
    "in the middle of": ["🎯", "⭕", "📍"],
    "tidy up": ["🧹", "✨", "🧺"],
    "stilt house": ["🛖", "🪵", "🪜"],
    "communal house": ["🏛️", "🪵", "🏘️"],
    "rong house": ["🛖", "🏛️", "⛰️"],
    "igloo": ["🧊", "❄️", "🏠"],
    "staircase": ["🪜", "🏠", "⬆️"],
    "roof": ["🏠", "🧱", "☀️"],
    "window shade": ["🪟", "☀️", "🏠"],
    "smart home": ["🏠", "📱", "💡"],

    # Appearance, Body, Personality & Friends
    "appearance": ["🪞", "👤", "✨"],
    "personality": ["💖", "😊", "🎭"],
    "cheek": ["😊", "👶", "🌸"],
    "shoulder": ["💪", "🎒", "🧍"],
    "nose": ["👃", "😊"],
    "mouth": ["👄", "😄", "🗣️"],
    "eye": ["👁️", "👀", "🔵"],
    "arm": ["💪", "🦾", "🏀"],
    "leg": ["🦵", "🏃", "⚽"],
    "foot": ["🦶", "👟", "🏃"],
    "ankle": ["🦶", "🩹", "🏃"],
    "curly": ["➰", "👩", "💇"],
    "blonde": ["👱", "✨", "💛"],
    "long": ["📏", "💇", "〰️"],
    "short": ["📐", "✂️", "🧍"],
    "round face": ["😊", "🌕", "👶"],
    "wear glasses": ["👓", "🤓", "😎"],
    "tall": ["🦒", "📏", "🏀"],
    "slim": ["🪶", "🧍", "✨"],
    "active": ["⚡", "🏃", "🤸"],
    "careful": ["🧐", "🛡️", "✅"],
    "caring": ["🤗", "💝", "🩺"],
    "clever": ["🦊", "🧠", "💡"],
    "confident": ["😎", "🎤", "💪"],
    "creative": ["🎨", "💡", "✨"],
    "friendly": ["🤝", "😊", "👋"],
    "funny": ["😂", "🤡", "🎭"],
    "hard-working": ["🐝", "💪", "📚"],
    "kind": ["💛", "🕊️", "🤝"],
    "loving": ["🥰", "❤️", "👨‍👩‍👧"],
    "shy": ["😳", "🙈", "🌸"],
    "patient": ["🧘", "⏳", "🌱"],
    "responsible": ["🛡️", "✅", "🤝"],
    "polite": ["🙇", "🙏", "😊"],
    "mature": ["🌳", "🧠", "👔"],
    "sensitive": ["🥺", "💔", "🌸"],
    "tolerant": ["🕊️", "🤗", "💛"],
    "hospitable": ["🫖", "🏡", "🤝"],
    "supportive": ["🤝", "🫶", "💪"],
    "optimistic": ["🌞", "🌈", "😊"],
    "humour": ["😄", "🎭", "😂"],
    "decisive": ["🎯", "⚡", "🧭"],
    "inquiring": ["🔍", "❓", "🧠"],
    "knowledgeable": ["🎓", "📚", "🦉"],
    "skilful": ["🛠️", "🎯", "🎨"],
    "adaptable": ["🦎", "🔄", "🌊"],
    "ambitious": ["🚀", "🏔️", "🏆"],

    # Neighbourhood, City, Places & Directions
    "neighbourhood": ["🏘️", "🌳", "🏡"],
    "neighbour": ["🧑‍🤝‍🧑", "👋", "🏡"],
    "suburb": ["🏡", "🌳", "🚲"],
    "downtown": ["🏙️", "🏢", "🚦"],
    "concrete jungle": ["🏙️", "🧱", "🏢"],
    "square": ["🏛️", "⛲", "🏙️"],
    "art gallery": ["🖼️", "🎨", "🏛️"],
    "cathedral": ["⛪", "🔔", "🏛️"],
    "temple": ["🛕", "🏮", "🙏"],
    "pagoda": ["🏯", "🪷", "🙏"],
    "railway station": ["🚉", "🚆", "🎫"],
    "bus stop": ["🚏", "🚌", "🕒"],
    "post office": ["🏤", "✉️", "📦"],
    "bank": ["🏦", "💰", "💳"],
    "cinema": ["🎬", "🍿", "🎟️"],
    "workshop": ["🛠️", "🏺", "🎨"],
    "museum": ["🏛️", "🏺", "🖼️"],
    "theatre": ["🎭", "🎟️", "🎶"],
    "stadium": ["🏟️", "⚽", "📣"],
    "cross the road": ["🚶", "🚸", "🚦"],
    "go straight": ["⬆️", "🛣️", "🧭"],
    "turn left": ["⬅️", "↩️", "🚗"],
    "turn right": ["➡️", "↪️", "🚗"],
    "second turning": ["🔀", "🗺️", "➡️"],
    "get lost": ["🗺️", "😵", "❓"],
    "ask the way": ["🙋", "🗺️", "🧭"],
    "busy": ["🐝", "🚦", "🏙️"],
    "crowded": ["👥", "🚇", "🏙️"],
    "noisy": ["📢", "🔊", "🚗"],
    "quiet": ["🤫", "🍃", "🏞️"],
    "peaceful": ["🕊️", "🌿", "🌅"],
    "modern": ["🏙️", "✨", "🤖"],
    "narrow": ["↕️", "🏘️", "🚲"],
    "wide": ["↔️", "🛣️", "🌊"],
    "boring": ["🥱", "😑", "💤"],
    "exciting": ["🤩", "🎢", "🎉"],
    "expensive": ["💎", "💸", "🏷️"],
    "pricey": ["💸", "💎", "🛍️"],
    "cheap": ["🪙", "🏷️", "🛒"],
    "convenient": ["👌", "⚡", "📱"],
    "landmark": ["🗼", "🗽", "🏛️"],
    "tower": ["🗼", "🏰", "🏙️"],
    "palace": ["🏰", "👑", "🏛️"],
    "bridge": ["🌉", "🚗", "🌊"],
    "harbour": ["⚓", "🚢", "🌊"],
    "coast": ["🏖️", "🌊", "🌴"],
    "coastline": ["🏖️", "🗺️", "🌊"],
    "city map": ["🗺️", "📍", "🧭"],
    "postcard": ["🏞️", "✉️", "📮"],
    "capital": ["🏛️", "🗺️", "⭐"],
    "capital city": ["🏛️", "🏙️", "⭐"],
    "ancient town": ["🏮", "🏘️", "🕰️"],
    "hotel": ["🏨", "🛏️", "🧳"],
    "café": ["☕", "🥐", "🪑"],
    "cafeteria": ["🍽️", "☕", "🥗"],
    "shopping centre": ["🏬", "🛍️", "🛒"],
    "shopping mall": ["🏬", "🛍️", "🎬"],
    "open-air market": ["🧺", "🥕", "☂️"],
    "farmers' market": ["🌽", "🍎", "🧺"],
    "supermarket": ["🛒", "🏪", "🥫"],
    "convenience store": ["🏪", "🥤", "🕒"],
    "discount shop": ["🏷️", "💸", "🛍️"],
    "bakery": ["🥐", "🥖", "🍰"],
    "construction site": ["🚧", "🏗️", "👷"],
    "public amenities": ["🏞️", "🏥", "🏫"],
    "green space": ["🌳", "🌿", "🏞️"],

    # Nature, Wonders, Geography & Space
    "natural wonder": ["🏞️", "✨", "🌍"],
    "mountain": ["⛰️", "🏔️", "🥾"],
    "mountain range": ["🏔️", "⛰️", "🌄"],
    "snow-covered peak": ["🏔️", "❄️", "⛰️"],
    "sharp peak": ["⛰️", "🗻", "☁️"],
    "mountain pass": ["🛣️", "⛰️", "🚴"],
    "river": ["🏞️", "🌊", "🚣"],
    "river bank": ["🏞️", "🌿", "🚣"],
    "waterfall": ["💦", "🏞️", "🌊"],
    "stream": ["💧", "🏞️", "🌿"],
    "forest": ["🌲", "🌳", "🦌"],
    "rainforest": ["🌴", "🦜", "🌧️"],
    "cave": ["🪨", "🦇", "🔦"],
    "desert": ["🏜️", "🐪", "🌵"],
    "beach": ["🏖️", "☀️", "🌊"],
    "island": ["🏝️", "🌴", "🌊"],
    "island country": ["🏝️", "🗺️", "🌊"],
    "bay": ["⛵", "🏝️", "🌊"],
    "national park": ["🏞️", "🌲", "🦌"],
    "nature reserve": ["🦚", "🌳", "🛡️"],
    "landscape": ["🏞️", "🌅", "🖼️"],
    "scenery": ["🌄", "🏞️", "📸"],
    "rock": ["🪨", "⛰️"],
    "sand dune": ["🏜️", "🐪", "☀️"],
    "slope": ["⛷️", "⛰️", "📐"],
    "hill": ["⛰️", "🌿", "🐑"],
    "valley": ["🏞️", "🌄", "🌿"],
    "cliff": ["🪨", "🌊", "⛰️"],
    "canyon": ["🏜️", "🪨", "🏞️"],
    "underwater volcano": ["🌋", "🌊", "🫧"],
    "volcanic eruption": ["🌋", "🔥", "💨"],
    "coral": ["🪸", "🐠", "🌊"],
    "coral reef": ["🪸", "🐠", "🤿"],
    "ocean": ["🌊", "🐋", "🌍"],
    "seabed": ["🐚", "🪸", "🌊"],
    "sunlight": ["☀️", "🌤️", "✨"],
    "sunset": ["🌇", "🌅", "☀️"],
    "snow": ["❄️", "☃️", "🏔️"],
    "planet": ["🪐", "🌍", "✨"],
    "planet earth": ["🌍", "🌎", "🌏"],
    "earth": ["🌍", "🌱", "💧"],
    "the moon": ["🌕", "🌙", "🚀"],
    "solar system": ["☀️", "🪐", "🌍"],
    "galaxy": ["🌌", "✨", "🔭"],
    "universe": ["🌌", "🪐", "⭐"],
    "outer space": ["🚀", "🌌", "👨‍🚀"],
    "space": ["🌌", "🚀", "🛸"],
    "space station": ["🛰️", "🚀", "👨‍🚀"],
    "star": ["⭐", "🌟", "✨"],
    "meteorite": ["☄️", "🪨", "💥"],
    "mercury": ["🪨", "☀️", "🪐"],
    "venus": ["🟡", "☁️", "🪐"],
    "mars": ["🔴", "🚀", "🪐"],
    "jupiter": ["🟠", "🌀", "🪐"],
    "saturn": ["🪐", "💍", "🌌"],
    "uranus": ["🔵", "❄️", "🪐"],
    "neptune": ["🔵", "💨", "🪐"],
    "alien": ["👽", "🛸", "👾"],
    "ufo": ["🛸", "👽", "✨"],
    "spaceship": ["🚀", "🛸", "👨‍🚀"],
    "rocket": ["🚀", "🔥", "🌌"],
    "astronaut": ["👨‍🚀", "👩‍🚀", "🌕"],
    "telescope": ["🔭", "🌟", "🌌"],
    "crater": ["🌑", "☄️", "🪨"],
    "satellite": ["🛰️", "📡", "🌍"],
    "continent": ["🗺️", "🌍", "🧭"],
    "pole": ["🧊", "🐻‍❄️", "🧭"],
    "polar region": ["🧊", "🐧", "❄️"],
    "equator": ["🌍", "☀️", "🌴"],
    "grassland": ["🌾", "🦓", "🦒"],
    "rainbow": ["🌈"],

    # Animals & Plants
    "dolphin": ["🐬", "🌊"],
    "fox": ["🦊", "🌲"],
    "tiger": ["🐯", "🐅"],
    "giraffe": ["🦒", "🌿"],
    "snake": ["🐍", "🌿"],
    "goldfish": ["🐠", "🐟"],
    "penguin": ["🐧", "❄️"],
    "kangaroo": ["🦘", "🇦🇺"],
    "koala": ["🐨", "🌿"],
    "kiwi": ["🥝", "🐦"],
    "camel": ["🐪", "🏜️"],
    "polar bear": ["🐻‍❄️", "🧊"],
    "zebra": ["🦓", "🌾"],
    "whale": ["🐳", "🐋", "🌊"],
    "shark": ["🦈", "🌊"],
    "sea turtle": ["🐢", "🌊"],
    "dugong": ["🦭", "🐋", "🌊"],
    "insect": ["🐞", "🦋", "🐝"],
    "poultry": ["🐓", "🦆", "🥚"],
    "cattle": ["🐄", "🐂", "🌾"],
    "shrimp": ["🦐", "🍤", "🌊"],
    "turkey": ["🦃", "🍗", "🍁"],
    "peach flower": ["🌸", "🌺", "🧧"],
    "peach blossom": ["🌸", "🌺", "🎊"],
    "kumquat tree": ["🍊", "🌳", "🧧"],
    "pine tree": ["🌲", "🎄", "❄️"],
    "ornamental tree": ["🪴", "🌳", "🌸"],
    "blooming flower": ["🌺", "🌷", "🌻"],
    "medicinal plant": ["🌿", "🌱", "🍵"],
    "plant trees": ["🌱", "🌳", "🪴"],
    "water plants": ["🚿", "🪴", "🌱"],
    "cut down trees": ["🪓", "🪵", "🌲"],

    # Food & Drink
    "seafood": ["🦞", "🦐", "🐟"],
    "rice cake": ["🍡", "🍙", "🥮"],
    "special food": ["🍲", "🥟", "🍱"],
    "street food": ["🍢", "🍜", "🥢"],
    "fast food": ["🍔", "🍟", "🍕"],
    "sweetened food": ["🧁", "🍭", "🍩"],
    "junk food": ["🍟", "🍔", "🥤"],
    "biscuit": ["🍪", "🥨"],
    "sweet": ["🍬", "🍭", "🍫"],
    "salt": ["🧂", "🍚"],
    "pepper": ["🌶️", "🧂"],
    "tofu": ["🧈", "🍲", "🥢"],
    "fried tofu": ["🧈", "🍳", "🥢"],
    "soybean": ["🫘", "🌱", "🥛"],
    "coloured vegetables": ["🥕", "🍅", "🥦"],
    "fried vegetables": ["🥦", "🥕", "🍳"],
    "soft drinks": ["🥤", "🧋", "🧊"],
    "roast chicken": ["🍗", "🍖", "🍽️"],
    "spring rolls": ["🥟", "🥢", "🍤"],
    "beef noodle soup": ["🍜", "🥩", "🥢"],
    "eel soup": ["🍲", "🥣", "🥄"],
    "pork": ["🥩", "🥓", "🍖"],
    "grilled pork": ["🍖", "🔥", "🥢"],
    "omelette": ["🍳", "🥚", "🧅"],
    "pancake": ["🥞", "🍯", "🧈"],
    "toast": ["🍞", "🧈", "☕"],
    "loaf of bread": ["🥖", "🍞", "🥐"],
    "popcorn": ["🍿", "🎬", "🧈"],
    "green tea": ["🍵", "🌿", "🫖"],
    "mineral water": ["💧", "🥤", "🧊"],
    "lemonade": ["🍋", "🥤", "🧊"],
    "winter melon juice": ["🧃", "🍈", "🧊"],
    "flour": ["🌾", "🥐", "🥣"],
    "butter": ["🧈", "🍞"],
    "onion": ["🧅", "🔪"],
    "fish sauce": ["🐟", "🍾", "🥣"],
    "moon cake": ["🥮", "🏮", "🌕"],
    "candy apple": ["🍎", "🍭", "🎃"],
    "chocolate eggs": ["🍫", "🥚", "🐰"],
    "five-colour sticky rice": ["🍚", "🌈", "🥣"],
    "sticky rice": ["🍚", "🌾", "🥢"],
    "young rice": ["🌾", "🍚", "🌿"],
    "curry": ["🍛", "🌶️", "🍚"],
    "fish and chips": ["🐟", "🍟", "🍋"],
    "vinegar": ["🍾", "🥗", "🍋"],
    "takeaway": ["🥡", "🛍️", "🍱"],
    "starter": ["🥗", "🥣", "🍽️"],
    "main dish": ["🍽️", "🥩", "🍝"],
    "dessert": ["🍰", "🍨", "🍮"],
    "healthy diet": ["🥗", "🥑", "🍎"],
    "balanced diet": ["🥗", "🥩", "🍎"],

    # Holidays, Festivals, Customs & Culture
    "celebrate": ["🎉", "🥳", "🎊"],
    "decorate": ["🎀", "✨", "🎊"],
    "family gathering": ["👨‍👩‍👧‍👦", "🍲", "🏠"],
    "family reunion": ["👨‍👩‍👧‍👦", "❤️", "🏮"],
    "lucky money": ["🧧", "💵", "🎉"],
    "red envelope": ["🧧", "💰", "🎊"],
    "watch fireworks": ["🎆", "🎇", "🌙"],
    "fireworks display": ["🎆", "🎇", "✨"],
    "visit relatives": ["👨‍👩‍👧", "🎁", "🏡"],
    "make a wish": ["🌠", "🕯️", "🙏"],
    "clean the house": ["🧹", "🧽", "✨"],
    "do the shopping": ["🛍️", "🛒", "💳"],
    "balloon": ["🎈", "🎉", "🎊"],
    "mid-autumn festival": ["🏮", "🥮", "🌕"],
    "lion dance": ["🦁", "🥁", "🏮"],
    "lantern": ["🏮", "🕯️", "✨"],
    "easter": ["🐰", "🥚", "🌷"],
    "painting eggs": ["🥚", "🎨", "🖌️"],
    "halloween": ["🎃", "👻", "🦇"],
    "carving pumpkins": ["🎃", "🔪", "🕯️"],
    "thanksgiving": ["🦃", "🥧", "🍂"],
    "christmas": ["🎄", "🎅", "🎁"],
    "cannes film festival": ["🎬", "🏆", "🌟"],
    "wedding": ["💒", "💍", "💐"],
    "wedding ceremony": ["💍", "💒", "💐"],
    "parade": ["🎺", "🎉", "🎈"],
    "feast": ["🍽️", "🍖", "🥂"],
    "costume": ["👘", "🎭", "👗"],
    "costume contest": ["🎭", "👗", "🏆"],
    "human chess": ["♟️", "🏯", "🚩"],
    "bamboo dancing": ["🎋", "💃", "🎶"],
    "bamboo pole": ["🎋", "🔔", "🏮"],
    "gong": ["🥁", "🔔", "🎶"],
    "gong show": ["🥁", "🎶", "🔥"],
    "bamboo flute": ["🪈", "🎋", "🎵"],
    "firecracker": ["🧨", "💥", "🧧"],
    "conical hat": ["👒", "🌾", "🇻🇳"],
    "kilt": ["🏴󠁧󠁢󠁳󠁣󠁴󠁿", "👗", "🎶"],
    "flag": ["🚩", "🏳️", "🗺️"],

    # Sports, Hobbies & Leisure
    "gym": ["🏋️", "💪", "🤸"],
    "fit": ["💪", "🏃", "🥗"],
    "sporty": ["⚽", "🏃", "🏀"],
    "exhausted": ["🥵", "😮‍💨", "💦"],
    "do karate": ["🥋", "👊", "🏆"],
    "do judo": ["🥋", "🤼", "🏅"],
    "do yoga": ["🧘", "🌿", "✨"],
    "do aerobics": ["🤸", "🎶", "💪"],
    "go jogging": ["🏃", "👟", "🌳"],
    "go swimming": ["🏊", "🌊", "🥽"],
    "go camping": ["⛺", "🏕️", "🔥"],
    "go cycling": ["🚴", "🚲", "🌳"],
    "go fishing": ["🎣", "🐟", "🚣"],
    "go boating": ["🚣", "⛵", "🌊"],
    "go skiing": ["⛷️", "❄️", "🏔️"],
    "snowboarding": ["🏂", "❄️", "🏔️"],
    "go skateboarding": ["🛹", "👟", "😎"],
    "go hiking": ["🥾", "⛰️", "🎒"],
    "go snorkelling": ["🤿", "🐠", "🪸"],
    "mountain climbing": ["🧗", "⛰️", "🪢"],
    "winter skiing": ["⛷️", "🏔️", "❄️"],
    "scuba diving": ["🤿", "🫧", "🐠"],
    "sailing": ["⛵", "💨", "🌊"],
    "play table tennis": ["🏓", "🏅"],
    "play chess": ["♟️", "🧠", "🏆"],
    "play volleyball": ["🏐", "🏖️", "🏅"],
    "play badminton": ["🏸", "🏅"],
    "racket": ["🏸", "🎾", "🏓"],
    "goggles": ["🥽", "🏊", "💧"],
    "sports shoes": ["👟", "🏃", "⚡"],
    "ball": ["⚽", "🏀", "🏐"],
    "marathon": ["🏃", "🏅", "⏱️"],
    "champion": ["🏆", "🥇", "👑"],
    "gold medal": ["🥇", "🏆", "🎖️"],
    "tug of war": ["🪢", "💪", "🏅"],
    "hide-and-seek": ["🙈", "🌳", "😄"],
    "fly a kite": ["🪁", "💨", "☀️"],
    "fly kites": ["🪁", "🌾", "💨"],
    "take photos": ["📸", "🖼️", "🌅"],
    "have a picnic": ["🧺", "🥪", "🌳"],
    "build dollhouses": ["🏠", "🧸", "✂️"],
    "dollhouse": ["🏠", "🧸", "🎀"],
    "horse riding": ["🐎", "🤠", "🏇"],
    "making models": ["🛩️", "🧩", "🔧"],
    "collect coins": ["🪙", "💰", "📦"],
    "collect teddy bears": ["🧸", "🎀", "❤️"],
    "collect stamps": ["📮", "✉️", "🖼️"],
    "do gardening": ["🪴", "🌱", "🌻"],
    "cardboard": ["📦", "✂️", "🪵"],
    "glue": ["🧴", "📎", "✂️"],
    "origami": ["🦢", "📄", "✨"],
    "fold paper": ["📄", "🦢", "✂️"],
    "knit": ["🧶", "🧣", "🧤"],
    "knitting kit": ["🧶", "🪡", "🧣"],
    "bracelet": ["📿", "💎", "✨"],
    "paper flower": ["🌸", "📄", "✂️"],
    "do diy": ["🛠️", "🎨", "✂️"],
    "do puzzles": ["🧩", "🧠", "💡"],
    "board game": ["🎲", "♟️", "🎮"],
    "surf the net": ["🌐", "💻", "🔍"],
    "surf the internet": ["🌐", "💻", "📱"],
    "message friends": ["💬", "📱", "👋"],
    "hang out": ["🧋", "🧑‍🤝‍🧑", "🛍️"],

    # Tech, Media, Devices & Communication
    "television": ["📺", "🎬", "🛋️"],
    "smart tv": ["📺", "📡", "✨"],
    "wireless tv": ["📺", "📶", "✨"],
    "programme": ["📺", "🎞️", "🎙️"],
    "channel": ["📡", "📺", "🔢"],
    "animated film": ["🎞️", "🦁", "🎨"],
    "cartoon": ["📺", "🐱", "🐭"],
    "comedy": ["😂", "🎭", "🎬"],
    "horror film": ["👻", "😱", "🎬"],
    "documentary": ["🎥", "🌍", "🦁"],
    "fantasy": ["🧙", "🦄", "✨"],
    "science fiction": ["🤖", "🚀", "👽"],
    "action film": ["💥", "🎬", "🦸"],
    "talent show": ["🎤", "🌟", "🎶"],
    "game show": ["🎯", "📺", "🏆"],
    "clip": ["🎞️", "▶️", "📱"],
    "smartphone": ["📱", "💬", "📸"],
    "mobile phone": ["📱", "📞", "🔋"],
    "telephone": ["☎️", "📞", "🗣️"],
    "tablet": ["📱", "✏️", "📖"],
    "laptop": ["💻", "⌨️", "🖥️"],
    "computer": ["🖥️", "💻", "🖱️"],
    "smartwatch": ["⌚", "❤️", "🏃"],
    "smart clock": ["⏰", "⌚", "🔔"],
    "e-reader": ["📖", "📱", "🔋"],
    "camcorder": ["📹", "🎬", "🎞️"],
    "portable music player": ["🎧", "🎵", "📱"],
    "robotic vacuum cleaner": ["🤖", "🧹", "🏠"],
    "3d printer": ["🖨️", "⚙️", "🧩"],
    "3d printing": ["🖨️", "⚙️", "🔬"],
    "touchscreen": ["👆", "📱", "✨"],
    "webcam": ["📷", "💻", "🎥"],
    "video conference": ["💻", "🎥", "👥"],
    "video call": ["📹", "📱", "👋"],
    "voice message": ["🎙️", "💬", "🔊"],
    "group call": ["👥", "📞", "💬"],
    "social network": ["🌐", "💬", "👍"],
    "social media": ["📱", "❤️", "💬"],
    "emoji": ["😄", "😍", "🥳"],
    "battery": ["🔋", "⚡", "📱"],
    "battery life": ["🔋", "⏳", "📱"],
    "charger": ["🔌", "🔋", "⚡"],
    "power bank": ["🔋", "🔌", "🎒"],
    "cable": ["🔌", "➰", "💻"],
    "keyboard": ["⌨️", "💻", "✍️"],
    "earphone": ["🎧", "🎵", "👂"],
    "headphones": ["🎧", "🎶", "🎙️"],
    "memory card": ["💾", "📷", "📁"],
    "screen": ["🖥️", "📱", "👁️"],
    "fingerprint": ["👆", "🔒", "📱"],
    "scanner": ["📠", "🔍", "🪪"],
    "face recognition": ["👤", "📷", "🔒"],
    "virtual reality": ["🥽", "🎮", "🚀"],
    "artificial intelligence": ["🤖", "🧠", "⚡"],
    "password": ["🔑", "🔒", "🛡️"],
    "internet connection": ["📶", "🌐", "📡"],
    "wifi": ["📶"],
    "zoom in": ["🔎", "🔍", "➕"],
    "download": ["⬇️", "📥", "📱"],
    "upload": ["⬆️", "📤", "☁️"],
    "email": ["📧", "✉️", "💻"],
    "send emails": ["📧", "✉️", "📤"],
    "send text": ["💬", "📱", "✉️"],
    "voice recognition": ["🎙️", "🗣️", "🤖"],
    "voice control": ["🗣️", "🎙️", "🏠"],

    # Transport & Travel
    "traffic jam": ["🚗", "🚕", "🚦"],
    "traffic light": ["🚦", "🛑", "⚠️"],
    "road sign": ["🛑", "⚠️", "🚸"],
    "zebra crossing": ["🦓", "🚶", "🚸"],
    "cycle lane": ["🚲", "🛣️", "💚"],
    "pavement": ["🚶", "🧱", "🌳"],
    "crossroads": ["➕", "🚦", "🛣️"],
    "pedestrian": ["🚶", "🚸", "👟"],
    "cyclist": ["🚴", "🚲", "🪖"],
    "passenger": ["🧑", "🚌", "✈️"],
    "motorbike": ["🏍️", "🛵", "🪖"],
    "plane": ["✈️", "🛫", "☁️"],
    "helicopter": ["🚁", "☁️", "🏠"],
    "super car": ["🏎️", "⚡", "🚀"],
    "flying car": ["🚗", "🪽", "☁️"],
    "driverless car": ["🚘", "🤖", "🛰️"],
    "electric car": ["🚙", "🔋", "⚡"],
    "hyperloop": ["🚄", "⚡", "🚀"],
    "skytran": ["🚝", "🏙️", "☁️"],
    "solowheel": ["🛞", "⚡", "🛴"],
    "bamboo-copter": ["🚁", "🎋", "☁️"],
    "teleporter": ["🌀", "✨", "⚡"],
    "double-decker bus": ["🚌", "🇬🇧", "🏙️"],
    "shuttle bus": ["🚐", "🚌", "🅿️"],
    "underground": ["🚇", "🚆", "⬇️"],
    "metro": ["🚇", "🎫", "🏙️"],
    "sky train": ["🚝", "🏙️", "⏱️"],
    "tram": ["🚋", "🚃", "🔔"],
    "ferry": ["⛴️", "🌊", "🏝️"],
    "dogsled": ["🛷", "🐕", "❄️"],
    "helmet": ["🪖", "⛑️", "🚲"],
    "seatbelt": ["💺", "🔒", "🚗"],
    "handlebar": ["🚲", "🤲", "🛣️"],
    "lorry": ["🚚", "🚛", "📦"],
    "passport": ["🛂", "📘", "✈️"],
    "visa": ["🛂", "🎫", "🌍"],
    "luggage": ["🧳", "🎒", "✈️"],
    "backpack": ["🎒", "🥾", "🧭"],
    "umbrella": ["☂️", "☔", "🌧️"],
    "waterproof coat": ["🧥", "🌧️", "☔"],
    "sleeping bag": ["🛌", "⛺", "🌙"],
    "suncream": ["🧴", "☀️", "🏖️"],
    "scissors": ["✂️", "📄"],
    "plaster": ["🩹", "🦶", "🏥"],
    "cruise": ["🚢", "🌊", "🌅"],
    "safari": ["🦁", "🚙", "🦒"],
    "air ticket": ["🎫", "✈️", "📱"],
    "entrance ticket": ["🎟️", "🏛️", "🚪"],
    "tour guide": ["🚩", "🗣️", "🗺️"],
    "itinerary": ["🗓️", "🗺️", "✈️"],
    "homestay": ["🏡", "🛋️", "🌴"],

    # Environment, Energy & Disasters
    "environment": ["🌍", "🌿", "♻️"],
    "environmental protection": ["🛡️", "🌍", "🌳"],
    "go green": ["🌱", "♻️", "🚲"],
    "reduce": ["⬇️", "♻️", "🛍️"],
    "reuse": ["🔄", "🫙", "♻️"],
    "recycle": ["♻️", "🗑️", "🧴"],
    "reusable bag": ["🛍️", "♻️", "🌿"],
    "recycling bin": ["♻️", "🗑️", "📦"],
    "plastic bag": ["🛍️", "🚫", "♻️"],
    "plastic bottle": ["🧴", "♻️", "💧"],
    "plastic rubbish": ["🗑️", "🧴", "🏖️"],
    "household waste": ["🗑️", "♻️", "🏠"],
    "waste sorting": ["♻️", "🗑️", "🔢"],
    "water pollution": ["🏭", "💧", "☠️"],
    "noise pollution": ["📢", "🔊", "🚗"],
    "global warming": ["🌡️", "🌍", "🔥"],
    "climate change": ["🌡️", "🌪️", "🌍"],
    "greenhouse gas": ["🏭", "💨", "🌡️"],
    "carbon footprint": ["👣", "🌍", "🌱"],
    "carbon dioxide": ["💨", "🏭", "🌲"],
    "solar energy": ["☀️", "⚡", "🔋"],
    "solar panel": ["☀️", "⚡", "🏠"],
    "wind energy": ["💨", "🌬️", "⚡"],
    "wind turbine": ["🌬️", "⚡", "⛰️"],
    "hydro energy": ["💧", "🌊", "⚡"],
    "nuclear energy": ["☢️", "⚛️", "⚡"],
    "coal": ["🪨", "🔥", "🏭"],
    "oil": ["🛢️", "⛽", "🚗"],
    "natural gas": ["🔥", "💨", "🍳"],
    "electricity": ["⚡", "💡", "🔌"],
    "light bulb": ["💡", "⚡", "✨"],
    "air conditioner": ["❄️", "💨", "🌡️"],
    "electric cooker": ["🍚", "🔌", "🍲"],
    "electric fan": ["🌀", "💨", "🔌"],
    "washing machine": ["🧺", "🫧", "👕"],
    "save energy": ["💡", "🔋", "🌱"],
    "save water": ["💧", "🚰", "🌱"],
    "pick up rubbish": ["🧹", "🗑️", "🧤"],
    "pick up litter": ["🗑️", "🧹", "🌿"],
    "natural disaster": ["🌪️", "🌊", "🌋"],
    "flood": ["🌊", "🏠", "🌧️"],
    "storm": ["⛈️", "🌩️", "💨"],
    "tropical storm": ["🌀", "⛈️", "🌴"],
    "thunderstorm": ["⛈️", "⚡", "🌧️"],
    "tornado": ["🌪️", "💨", "⚠️"],
    "earthquake": ["🫨", "🏚️", "⚠️"],
    "landslide": ["🪨", "⛰️", "🌧️"],
    "tsunami": ["🌊", "🏝️", "⚠️"],
    "drought": ["🏜️", "☀️", "💧"],
    "bush fire": ["🔥", "🌲", "🚒"],
    "lightning": ["⚡", "🌩️", "⛈️"],
    "heavy rain": ["🌧️", "☔", "⛈️"],
    "emergency kit": ["🧰", "🩹", "🔦"],
    "rescue worker": ["🧑‍🚒", "🚑", "⛑️"],
    "whistle": ["📢", "🆘", "🔔"],

    # Health, Community & Jobs
    "healthy habit": ["🥗", "🏃", "😴"],
    "health problem": ["🩺", "🤒", "💊"],
    "sunburn": ["☀️", "🥵", "🧴"],
    "lip balm": ["💄", "💋", "❄️"],
    "chapped lips": ["👄", "❄️", "💧"],
    "eye drops": ["👁️", "💧", "💊"],
    "wear a mask": ["😷", "🛡️", "🏥"],
    "itchy eyes": ["👁️", "😢", "🌫️"],
    "runny nose": ["🤧", "🧻", "🤒"],
    "sore throat": ["🧣", "🤒", "🍯"],
    "sore eyes": ["👁️", "💻", "😫"],
    "eye strain": ["👁️", "🖥️", "👓"],
    "cough": ["😷", "🤒", "💧"],
    "medicine": ["💊", "🩺", "🏥"],
    "get enough sleep": ["😴", "🛏️", "🌙"],
    "stay up late": ["🦉", "🌙", "🥱"],
    "work out": ["🏋️", "💪", "🏃"],
    "donate books": ["📚", "🎁", "🤝"],
    "donate clothes": ["👕", "🎁", "📦"],
    "nursing home": ["👵", "👴", "🏡"],
    "orphanage": ["👶", "🏠", "❤️"],
    "the elderly": ["👴", "👵", "🤝"],
    "volunteer": ["🙋", "🤝", "❤️"],
    "do volunteer work": ["🤝", "🌱", "❤️"],
    "police officer": ["👮", "🚓", "🛡️"],
    "firefighter": ["🧑‍🚒", "🚒", "🔥"],
    "electrician": ["⚡", "🔧", "💡"],
    "garbage collector": ["🚛", "🗑️", "🧹"],
    "delivery person": ["📦", "🛵", "🚚"],
    "doctor robot": ["🤖", "🩺", "🏥"],
    "teacher robot": ["🤖", "🧑‍🏫", "📚"],
    "home robot": ["🤖", "🏠", "🧹"],
    "worker robot": ["🤖", "🏗️", "🔧"],
    "robot teacher": ["🤖", "🧑‍🏫", "💻"],
    "software engineer": ["👨‍💻", "💻", "⚙️"],
    "surgeon": ["🧑‍⚕️", "🏥", "🩺"],
    "mechanic": ["🔧", "🚗", "🛠️"],
    "bartender": ["🍹", "🍸", "🧊"],
    "cashier": ["🧾", "💵", "🛒"],
    "tailor": ["🪡", "🧵", "👔"],
    "garment worker": ["🧵", "👕", "🏭"],
    "assembly worker": ["⚙️", "🏭", "🔧"],
    "hairdresser": ["💇", "✂️", "🪮"],
    "farmer": ["👨‍🌾", "🌾", "🚜"],
    "astronaut": ["👨‍🚀", "🚀", "🌕"],
    "pilot": ["👨‍✈️", "✈️", "☁️"],
    "artist": ["🎨", "🖌️", "🖼️"],
    "painter": ["🎨", "🖌️", "🖼️"],
    "musician": ["🎵", "🎸", "🎻"],
    "composer": ["🎼", "🎹", "✍️"],
    "actress": ["🎭", "🎬", "🌟"],
    "director": ["🎬", "📣", "🎥"],
    "artisan": ["🏺", "🛠️", "🎨"],
    "pottery": ["🏺", "🥣", "🎨"],
    "clay": ["🏺", "🧱", "✋"],
    "job interview": ["🤝", "💼", "📋"],
    "resume": ["📄", "💼", "✍️"],
    "salary": ["💵", "💰", "💼"],
    "certificate": ["📜", "🎓", "✅"],
    "degree": ["🎓", "📜", "🏛️"],
    "university": ["🏛️", "🎓", "📚"],
    "vocational college": ["🛠️", "🎓", "🏫"],

    # Farming & Countryside
    "countryside": ["🌾", "🏡", "🐄"],
    "paddy field": ["🌾", "💧", "🌄"],
    "terraced field": ["🌾", "⛰️", "🌄"],
    "combine harvester": ["🚜", "🌾", "⚙️"],
    "harvest time": ["🌾", "🧺", "☀️"],
    "plough fields": ["🚜", "🐂", "🌾"],
    "herd cattle": ["🐄", "🌿", "👦"],
    "milk cows": ["🐄", "🥛", "🪣"],
    "feed pigs": ["🐷", "🌽", "🪣"],
    "catch fish": ["🎣", "🐟", "🌊"],
    "orchard": ["🍊", "🍎", "🌳"],
    "pick fruit": ["🍓", "🍎", "🧺"],
    "canal": ["🛶", "🌊", "🌿"],
    "pond": ["🪷", "🐟", "💧"],
    "lighthouse": ["🚨", "🗼", "🌊"],
    "waterwheel": ["🎡", "💧", "🪵"],
    "coffee plantation": ["☕", "🌱", "⛰️"],
    "farming tools": ["🪓", "🌾", "🛠️"],

    # Shopping, Money & Misc
    "credit card": ["💳", "🛍️", "💻"],
    "price tag": ["🏷️", "💵", "👕"],
    "voucher": ["🎟️", "🎁", "💰"],
    "receipt": ["🧾", "🛒"],
    "trophy": ["🏆"],
    "clock": ["🕒", "⏰"],
    "calendar": ["📅", "🗓️"],
    "to-do list": ["📋", "✅", "✏️"],
    "shopping": ["🛍️", "🛒"],
    "online shopping": ["🛒", "📱", "📦"],
    "customer": ["🛍️", "🙂", "💳"],
    "sunglasses": ["🕶️"],
    "helmet": ["🪖", "🚲"],
    "shoes": ["👟", "👞"],
    "guitar": ["🎸"],
    "piano": ["🎹"],
    "violin": ["🎻"],
    "drum": ["🥁"],
    "bookshop": ["📚", "🏪", "📖"],
    "magazine": ["📰", "📖", "🖼️"],
    "comic book": ["💬", "📖", "🦸"],
    "newspaper": ["📰", "☕"],
    "mirror": ["🪞"],
    "key": ["🔑"],
    "lock": ["🔒"],
    "gift": ["🎁"],
    "present": ["🎁"],
    "fire": ["🔥"],
    "water": ["💧"],
    "sun": ["☀️"],
    "moon": ["🌙"],
    "tree": ["🌳"],
    "flower": ["🌸"],
    "rice": ["🍚"],
    "bread": ["🍞"],
    "egg": ["🥚"],
    "milk": ["🥛"],
    "fish": ["🐟"],
    "dog": ["🐶"],
    "cat": ["🐱"],
    "bird": ["🐦"],
    "horse": ["🐎"],
    "robot": ["🤖"],
}

# English keyword matches (checked when exact phrase isn't found)
EN_KEYWORD_MAP = [
    ("school", ["🏫", "🎒", "📚"]),
    ("book", ["📖", "📚", "📘"]),
    ("study", ["📖", "✍️", "🧠"]),
    ("learn", ["🧠", "📚", "💡"]),
    ("exam", ["📝", "🎓", "💯"]),
    ("test", ["📄", "✏️", "✅"]),
    ("teacher", ["🧑‍🏫", "📝", "🏫"]),
    ("student", ["🧑‍🎓", "🎒", "📖"]),
    ("music", ["🎵", "🎶", "🎧"]),
    ("song", ["🎤", "🎶", "🎵"]),
    ("dance", ["💃", "🕺", "🎶"]),
    ("film", ["🎬", "🍿", "🎥"]),
    ("movie", ["🎬", "🍿", "📺"]),
    ("art", ["🎨", "🖌️", "🖼️"]),
    ("paint", ["🎨", "🖌️", "🖍️"]),
    ("draw", ["✏️", "🎨", "🖍️"]),
    ("photo", ["📸", "🖼️", "📷"]),
    ("camera", ["📷", "📸", "🎥"]),
    ("video", ["📹", "🎬", "▶️"]),
    ("phone", ["📱", "📞", "💬"]),
    ("computer", ["💻", "🖥️", "⌨️"]),
    ("internet", ["🌐", "📶", "💻"]),
    ("online", ["🌐", "💻", "📱"]),
    ("digital", ["💻", "📱", "🔢"]),
    ("app", ["📱", "⚙️", "✨"]),
    ("robot", ["🤖", "⚙️", "🔋"]),
    ("space", ["🚀", "🌌", "🛰️"]),
    ("planet", ["🪐", "🌍", "🌌"]),
    ("earth", ["🌍", "🌱", "💧"]),
    ("solar", ["☀️", "⚡", "🔋"]),
    ("wind", ["💨", "🌬️", "🍃"]),
    ("water", ["💧", "🌊", "🚰"]),
    ("sea", ["🌊", "🏖️", "🐠"]),
    ("ocean", ["🌊", "🐳", "⛵"]),
    ("river", ["🏞️", "🌊", "🚣"]),
    ("mountain", ["⛰️", "🏔️", "🥾"]),
    ("forest", ["🌲", "🌳", "🦌"]),
    ("tree", ["🌳", "🌲", "🌱"]),
    ("flower", ["🌸", "🌺", "🌷"]),
    ("plant", ["🌱", "🪴", "🌿"]),
    ("garden", ["🌻", "🪴", "🏡"]),
    ("park", ["🏞️", "🌳", "🛝"]),
    ("animal", ["🐾", "🦁", "🦌"]),
    ("wildlife", ["🦌", "🐯", "🌿"]),
    ("bird", ["🐦", "🦜", "🕊️"]),
    ("fish", ["🐟", "🐠", "🎣"]),
    ("food", ["🍽️", "🍲", "🥗"]),
    ("meal", ["🍱", "🍽️", "🍲"]),
    ("eat", ["🍽️", "😋", "🥗"]),
    ("cook", ["🍳", "👨‍🍳", "🍲"]),
    ("drink", ["🥤", "🧃", "☕"]),
    ("coffee", ["☕", "🥐", "🫖"]),
    ("fruit", ["🍎", "🍊", "🍓"]),
    ("rice", ["🍚", "🌾", "🥢"]),
    ("cake", ["🍰", "🎂", "🧁"]),
    ("shop", ["🛍️", "🏪", "🛒"]),
    ("market", ["🧺", "🥕", "🏪"]),
    ("buy", ["🛒", "💳", "🛍️"]),
    ("sell", ["🏷️", "💰", "🏪"]),
    ("money", ["💰", "💵", "🪙"]),
    ("price", ["🏷️", "💲", "🧾"]),
    ("pay", ["💳", "💵", "📱"]),
    ("house", ["🏠", "🏡", "🛋️"]),
    ("home", ["🏡", "🏠", "❤️"]),
    ("room", ["🚪", "🛋️", "🛏️"]),
    ("city", ["🏙️", "🏢", "🚦"]),
    ("town", ["🏘️", "🏪", "🚲"]),
    ("village", ["🏡", "🌾", "🌳"]),
    ("street", ["🛣️", "🚦", "🏙️"]),
    ("road", ["🛣️", "🚗", "🚦"]),
    ("traffic", ["🚦", "🚗", "🚌"]),
    ("car", ["🚗", "🚙", "🛣️"]),
    ("bus", ["🚌", "🚏", "🎫"]),
    ("bike", ["🚲", "🚴", "🪖"]),
    ("bicycle", ["🚲", "🚴", "🛞"]),
    ("train", ["🚆", "🚉", "🚄"]),
    ("boat", ["⛵", "🚣", "🌊"]),
    ("ship", ["🚢", "⚓", "🌊"]),
    ("fly", ["✈️", "🕊️", "☁️"]),
    ("travel", ["✈️", "🧳", "🗺️"]),
    ("tour", ["🗺️", "📸", "🚌"]),
    ("holiday", ["🏖️", "✈️", "🎉"]),
    ("festival", ["🎉", "🏮", "🥁"]),
    ("celebrat", ["🥳", "🎉", "🎊"]),
    ("tradition", ["🏮", "🎎", "🏛️"]),
    ("custom", ["🙏", "🏮", "🎎"]),
    ("culture", ["🏛️", "🎭", "🌏"]),
    ("history", ["📜", "🏺", "🏛️"]),
    ("ancient", ["🏺", "🏰", "🗿"]),
    ("sport", ["⚽", "🏀", "🏅"]),
    ("game", ["🎮", "🎲", "⚽"]),
    ("play", ["⚽", "🎮", "🛝"]),
    ("run", ["🏃", "👟", "⚡"]),
    ("swim", ["🏊", "🌊", "🥽"]),
    ("camp", ["⛺", "🔥", "🌲"]),
    ("health", ["💚", "🩺", "🥗"]),
    ("doctor", ["🩺", "👨‍⚕️", "🏥"]),
    ("hospital", ["🏥", "🚑", "🩺"]),
    ("sleep", ["😴", "🛏️", "🌙"]),
    ("rain", ["🌧️", "☔", "⛈️"]),
    ("sun", ["☀️", "🌞", "🕶️"]),
    ("hot", ["🔥", "🥵", "☀️"]),
    ("cold", ["🥶", "❄️", "🧣"]),
    ("warm", ["☀️", "🔥", "🧣"]),
    ("snow", ["❄️", "☃️", "⛷️"]),
    ("fire", ["🔥", "🚒", "🕯️"]),
    ("smoke", ["💨", "🏭", "😷"]),
    ("waste", ["🗑️", "♻️", "🧴"]),
    ("rubbish", ["🗑️", "🧹", "♻️"]),
    ("pollut", ["🏭", "💨", "☠️"]),
    ("protect", ["🛡️", "🌍", "🤝"]),
    ("save", ["🛟", "💰", "🌱"]),
    ("energy", ["⚡", "🔋", "☀️"]),
    ("power", ["⚡", "🔌", "🔋"]),
    ("electric", ["⚡", "🔌", "💡"]),
    ("work", ["💼", "🛠️", "💻"]),
    ("job", ["💼", "👷", "📋"]),
    ("career", ["💼", "🚀", "🎓"]),
    ("skill", ["🛠️", "🧠", "🎯"]),
    ("time", ["⏰", "⏳", "📅"]),
    ("hour", ["⏰", "🕒", "⏳"]),
    ("day", ["📅", "☀️", "🗓️"]),
    ("night", ["🌙", "⭐", "🦉"]),
    ("morning", ["🌅", "☀️", "🐓"]),
    ("friend", ["🧑‍🤝‍🧑", "🤝", "😊"]),
    ("family", ["👨‍👩‍👧‍👦", "🏠", "❤️"]),
    ("parent", ["👨‍👩‍👧", "❤️", "🏡"]),
    ("child", ["🧒", "👧", "👦"]),
    ("people", ["👥", "🧑‍🤝‍🧑", "🌍"]),
    ("speak", ["🗣️", "🎤", "💬"]),
    ("talk", ["💬", "🗣️", "📞"]),
    ("listen", ["👂", "🎧", "🎵"]),
    ("read", ["📖", "📚", "👓"]),
    ("write", ["✍️", "📝", "✒️"]),
    ("word", ["🔤", "📖", "💬"]),
    ("language", ["🗣️", "🌍", "🔤"]),
    ("english", ["🇬🇧", "🔤", "📖"]),
    ("clothes", ["👕", "👗", "🧥"]),
    ("wear", ["👕", "👓", "👟"]),
    ("hat", ["👒", "🧢", "🎩"]),
    ("bag", ["🎒", "🛍️", "👜"]),
    ("gift", ["🎁", "🎀", "🎉"]),
    ("happy", ["😊", "🥳", "😄"]),
    ("sad", ["😢", "😔", "💔"]),
    ("angry", ["😠", "💢", "😤"]),
    ("fear", ["😨", "😱", "🛡️"]),
    ("stress", ["😫", "💆", "💨"]),
    ("relax", ["😌", "🍵", "🛋️"]),
    ("laugh", ["😂", "😄", "🤣"]),
    ("smile", ["😊", "😁", "✨"]),
    ("prize", ["🏆", "🥇", "🎁"]),
    ("win", ["🏆", "🥇", "🎉"]),
    ("contest", ["🏆", "🎯", "📣"]),
    ("competition", ["🏆", "🏃", "🎯"]),
]

# Vietnamese meaning keyword matches
VI_KEYWORD_MAP = [
    ("trường", ["🏫", "🎒", "🎓"]),
    ("học", ["📚", "📝", "🎓"]),
    ("sách", ["📖", "📚", "📘"]),
    ("bút", ["✏️", "🖊️", "🖍️"]),
    ("nhà", ["🏠", "🏡", "🛋️"]),
    ("phòng", ["🚪", "🛋️", "🛏️"]),
    ("bếp", ["🍳", "🍲", "🍽️"]),
    ("bạn", ["🧑‍🤝‍🧑", "🤝", "😊"]),
    ("gia đình", ["👨‍👩‍👧‍👦", "🏡", "❤️"]),
    ("thể thao", ["⚽", "🏀", "🏃"]),
    ("bóng", ["⚽", "🏀", "🏐"]),
    ("bơi", ["🏊", "🌊", "🥽"]),
    ("xe đạp", ["🚲", "🚴", "🪖"]),
    ("xe buýt", ["🚌", "🚏", "🎫"]),
    ("ô tô", ["🚗", "🚙", "🚦"]),
    ("máy bay", ["✈️", "🛫", "☁️"]),
    ("tàu", ["🚆", "🚢", "🚀"]),
    ("đường", ["🛣️", "🚦", "🚶"]),
    ("thành phố", ["🏙️", "🏢", "🚦"]),
    ("làng", ["🏡", "🌾", "🌳"]),
    ("nông thôn", ["🌾", "🐄", "🏡"]),
    ("núi", ["⛰️", "🏔️", "🥾"]),
    ("sông", ["🏞️", "🌊", "🚣"]),
    ("biển", ["🏖️", "🌊", "🐚"]),
    ("rừng", ["🌲", "🌳", "🦌"]),
    ("cây", ["🌳", "🌱", "🪴"]),
    ("hoa", ["🌸", "🌺", "🌻"]),
    ("mưa", ["🌧️", "☔", "⛈️"]),
    ("nắng", ["☀️", "😎", "🌤️"]),
    ("gió", ["💨", "🌬️", "🪁"]),
    ("bão", ["⛈️", "🌀", "🌪️"]),
    ("lũ", ["🌊", "🌧️", "🆘"]),
    ("động đất", ["🫨", "🏚️", "⚠️"]),
    ("núi lửa", ["🌋", "🔥", "💨"]),
    ("nước", ["💧", "🚰", "🌊"]),
    ("điện", ["⚡", "💡", "🔌"]),
    ("năng lượng", ["⚡", "🔋", "☀️"]),
    ("môi trường", ["🌍", "🌿", "♻️"]),
    ("rác", ["🗑️", "♻️", "🧹"]),
    ("tái chế", ["♻️", "🔄", "🗑️"]),
    ("tết", ["🧧", "🌸", "🎆"]),
    ("lễ hội", ["🎉", "🏮", "🥁"]),
    ("âm nhạc", ["🎵", "🎶", "🎸"]),
    ("nhạc", ["🎶", "🎵", "🎧"]),
    ("phim", ["🎬", "🍿", "📺"]),
    ("tranh", ["🖼️", "🎨", "🖌️"]),
    ("ảnh", ["📸", "🖼️", "📷"]),
    ("ti vi", ["📺", "📡", "🛋️"]),
    ("điện thoại", ["📱", "📞", "💬"]),
    ("máy tính", ["💻", "🖥️", "⌨️"]),
    ("mạng", ["🌐", "📶", "💻"]),
    ("trò chơi", ["🎮", "🎲", "🧩"]),
    ("món", ["🍲", "🍽️", "🍱"]),
    ("ăn", ["🍽️", "🥗", "😋"]),
    ("uống", ["🥤", "☕", "🧃"]),
    ("bánh", ["🍰", "🥐", "🥮"]),
    ("chợ", ["🧺", "🥕", "🏪"]),
    ("mua", ["🛒", "🛍️", "💳"]),
    ("tiền", ["💵", "💰", "🪙"]),
    ("giá", ["🏷️", "💲", "🧾"]),
    ("quần áo", ["👕", "👗", "🧥"]),
    ("áo", ["👕", "🧥", "👔"]),
    ("vũ trụ", ["🌌", "🚀", "🪐"]),
    ("hành tinh", ["🪐", "🌍", "🔴"]),
    ("người máy", ["🤖", "⚙️", "🦾"]),
    ("bệnh", ["🤒", "🏥", "💊"]),
    ("sức khỏe", ["💚", "🩺", "🥗"]),
    ("ngủ", ["😴", "🛏️", "🌙"]),
    ("nghề", ["💼", "🛠️", "🎓"]),
    ("công việc", ["💼", "💻", "📋"]),
    ("tiếng anh", ["🇬🇧", "🔤", "🗣️"]),
    ("ngôn ngữ", ["🗣️", "🌍", "💬"]),
    ("từ vựng", ["🔤", "📖", "📝"]),
    ("du lịch", ["✈️", "🧳", "🗺️"]),
    ("khách sạn", ["🏨", "🛏️", "🧳"]),
    ("di sản", ["🏛️", "🏺", "🌏"]),
    ("lịch sử", ["📜", "🏺", "🏛️"]),
    ("cổ", ["🏺", "🏰", "🕰️"]),
    ("tương lai", ["🚀", "🤖", "🔮"]),
    ("thời gian", ["⏰", "⏳", "📅"]),
    ("nhanh", ["⚡", "🚀", "🏃"]),
    ("đẹp", ["✨", "🌺", "😍"]),
    ("tuyệt", ["🌟", "🤩", "👏"]),
    ("tốt", ["👍", "💚", "✨"]),
    ("xấu", ["👎", "🌫️", "⚠️"]),
    ("vui", ["😊", "🥳", "🎉"]),
    ("buồn", ["😢", "😔", "🌧️"]),
    ("sợ", ["😨", "😱", "👻"]),
    ("giúp", ["🤝", "🫶", "🛟"]),
    ("chia sẻ", ["🤝", "🤲", "💛"]),
]

# Diverse per-topic emoji pools (40+ safe Twemoji icons per broad category) for fallback diversity
THEME_POOLS = {
    "school": ["🏫", "🎒", "📚", "📖", "✏️", "🖊️", "📏", "📐", "🧮", "📓", "📔", "🎨", "🔬", "🧪", "💻", "🖥️", "⚽", "🎹", "🚲", "🏆", "💯", "🔔", "🧠", "💡", "📝", "🎓", "🧑‍🏫", "🪑", "📋", "⏰", "🗺️", "🔤", "🌐", "🎧", "📽️", "🪴"],
    "home": ["🏠", "🏡", "🏢", "🛋️", "🛏️", "🛁", "🚿", "🍳", "🍽️", "🧊", "🪑", "💡", "🪞", "🚪", "🪟", "🪴", "🧹", "🧺", "📺", "📚", "🕰️", "🖼️", "🔑", "🧻", "🧼", "🪵", "🧱", "🛏️", "🧴", "☕", "🥣", "🍴"],
    "people": ["😊", "😎", "🤗", "🥳", "🤩", "🧠", "💡", "❤️", "💛", "🤝", "👋", "👍", "💪", "👀", "🗣️", "👂", "👓", "🎒", "📸", "🎨", "🎵", "⚽", "🏃", "🚴", "☕", "📖", "🌟", "✨", "🫶", "🙌", "👏", "🌈"],
    "city_travel": ["🏙️", "🏘️", "🏛️", "🗼", "🗽", "🌉", "🏰", "🏨", "🏬", "🏪", "🏥", "🏫", "🚉", "🚌", "🚇", "🚋", "🚲", "🚗", "✈️", "🚢", "⛵", "🗺️", "🧭", "🧳", "📸", "🎫", "🛂", "☕", "🍜", "🛍️", "🚦", "🛣️", "⛱️", "🏖️", "🏝️", "🌅"],
    "nature_green": ["🌍", "🌱", "🌿", "🌳", "🌲", "🌴", "🌸", "🌺", "🌻", "⛰️", "🏔️", "🏞️", "🌊", "💧", "☀️", "🌬️", "🌧️", "🌈", "♻️", "🗑️", "🚲", "🔋", "⚡", "💡", "🐢", "🐬", "🦜", "🦌", "🐝", "🦋", "🪸", "🌾", "🪨", "🔥", "🌡️", "🛡️"],
    "festivals_culture": ["🎉", "🎊", "🥳", "🏮", "🎆", "🎇", "🧧", "🎁", "🎈", "🎀", "🎄", "🎃", "🐰", "🥚", "🦃", "🥮", "🎂", "🍰", "🎵", "🎶", "🥁", "💃", "🎭", "👘", "👒", "🏺", "📜", "🏛️", "👑", "💒", "💍", "💐", "🕯️", "🙏", "🍽️", "🥢"],
    "tech_space": ["📱", "💻", "🖥️", "⌨️", "🖱️", "🎧", "📷", "📹", "📺", "⌚", "🔋", "🔌", "⚡", "💡", "🤖", "🦾", "🚀", "🛸", "🛰️", "🪐", "🌍", "🌕", "🌌", "⭐", "☄️", "🔭", "🔬", "🧪", "🧬", "🖨️", "📡", "🌐", "📶", "🔒", "🔑", "⚙️"],
    "food": ["🍲", "🍜", "🍛", "🍚", "🍱", "🥗", "🍗", "🥩", "🍤", "🐟", "🥚", "🍳", "🍞", "🥖", "🥐", "🥞", "🧈", "🧂", "🌶️", "🧅", "🥕", "🍅", "🥦", "🍎", "🍊", "🍋", "🍓", "☕", "🍵", "🥤", "🧃", "🍰", "🍪", "🍫", "🍭", "🍿"],
    "work_future": ["💼", "🎓", "📜", "📋", "📝", "💻", "🛠️", "🔧", "⚙️", "🩺", "👨‍⚕️", "🧑‍🏫", "🧑‍🚒", "👮", "🧑‍🌾", "🧑‍🍳", "🧑‍🎨", "🚀", "🏆", "🎯", "💡", "⏰", "📅", "🤝", "💬", "🗣️", "💵", "💳", "🏢", "🏭", "🌱", "✨", "🔍", "📊", "🧩", "🛡️"],
}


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


def emoji_to_codepoints(emoji: str, strip_fe0f: bool = True) -> str:
    cps = [ord(ch) for ch in emoji]
    if strip_fe0f and 0x200D not in cps:
        cps = [cp for cp in cps if cp != 0xFE0F]
    return "-".join(f"{cp:x}" for cp in cps)


def resolve_twemoji_url(emoji: str, cache: dict) -> str:
    if emoji in cache:
        return cache[emoji]

    candidates = []
    # Standard Twemoji convention strips U+FE0F unless ZWJ is present,
    # and sometimes strips U+FE0F everywhere. Try both!
    cp_no_zwj = emoji_to_codepoints(emoji, strip_fe0f=True)
    cp_all_strip = "-".join(f"{ord(ch):x}" for ch in emoji if ord(ch) != 0xFE0F)
    cp_raw = "-".join(f"{ord(ch):x}" for ch in emoji)
    for cp in (cp_no_zwj, cp_all_strip, cp_raw):
        if cp and cp not in candidates:
            candidates.append(cp)

    for cp in candidates:
        url = f"{TWEMOJI_BASE}/{cp}.svg"
        req = urllib.request.Request(url, method="GET", headers={"User-Agent": "VGA-Visual-Verify/5.0"})
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                if resp.status == 200:
                    body = resp.read(256).decode("utf8", errors="ignore")
                    if "<svg" in body:
                        cache[emoji] = url
                        return url
        except Exception:
            continue

    raise RuntimeError(f"Twemoji SVG not found (404/network) for emoji {emoji!r} (tried {candidates})")


def get_candidates(word: str, meaning: str, theme_key: str):
    w_norm = re.sub(r"\s+", " ", word.strip().lower())
    m_norm = re.sub(r"\s+", " ", meaning.strip().lower())
    candidates = []
    seen = set()

    def push(emojis, is_direct):
        for em in emojis:
            if em not in seen:
                seen.add(em)
                candidates.append((em, is_direct))

    # 1. Exact phrase match
    if w_norm in EXACT_MAP:
        push(EXACT_MAP[w_norm], True)

    # 2. English token / substring matches (longer keywords first)
    tokens = re.findall(r"[a-z0-9]+", w_norm)
    for kw, emojis in EN_KEYWORD_MAP:
        if kw in tokens or (len(kw) >= 4 and kw in w_norm):
            push(emojis, True)

    # 3. Vietnamese meaning keyword matches
    for kw, emojis in VI_KEYWORD_MAP:
        if kw in m_norm:
            push(emojis, True)

    # 4. Unit theme pool (fallback diversity)
    push(THEME_POOLS.get(theme_key, THEME_POOLS["school"]), False)
    # Also append general backup emojis in case a 50-word unit exhausts one pool
    push(["🌟", "✨", "🎯", "📘", "💡", "🔑", "🧭", "📌", "🧩", "🪄", "🌈", "🌍", "🍀", "🎈"], False)
    return candidates


def verify_urls_parallel(emojis: set) -> dict:
    cache = {}
    unique_list = sorted(emojis)
    print(f"Verifying {len(unique_list)} unique Twemoji SVG URLs via HTTP...")
    with concurrent.futures.ThreadPoolExecutor(max_workers=20) as ex:
        fut_map = {ex.submit(resolve_twemoji_url, em, {}): em for em in unique_list}
        for fut in concurrent.futures.as_completed(fut_map):
            em = fut_map[fut]
            url = fut.result()
            cache[em] = url
    print(f"Verified 100% ({len(cache)}/{len(unique_list)}) Twemoji SVG URLs returned HTTP 200 <svg>!")
    return cache


def parse_data_file(path: Path, grade: str):
    text = path.read_text(encoding="utf8")
    pat = re.compile(rf'(window\.APP_DATA\.grades\["{grade}"\]\s*=\s*)(\{{.*\}})(\s*;?\s*)$', re.S)
    m = pat.search(text)
    if not m:
        raise RuntimeError(f"Could not parse JSON object in {path}")
    return m.group(1), json.loads(m.group(2)), m.group(3)


def verify_existing():
    all_urls = set()
    total_vocab = 0
    direct_count = 0
    total_dups = 0
    for grade, path in DATA_FILES:
        _, data, _ = parse_data_file(path, grade)
        for u in data["units"]:
            seen_imgs = set()
            for v in u["vocab"]:
                total_vocab += 1
                img = v.get("image", "")
                vis = v.get("visual", "")
                assert img.startswith("https://") and img.endswith(".svg"), f"Missing/bad image in {v.get('id')}: {img}"
                assert vis, f"Missing visual in {v.get('id')}"
                if v.get("visualDirect"):
                    direct_count += 1
                if img in seen_imgs:
                    total_dups += 1
                seen_imgs.add(img)
                all_urls.add(img)

    print(f"Existing data check: vocab={total_vocab}, direct={direct_count} ({direct_count*100//total_vocab}%), in-unit duplicates={total_dups}, unique URLs={len(all_urls)}")
    print(f"HTTP-checking all {len(all_urls)} unique URLs...")
    def check_url(url):
        req = urllib.request.Request(url, method="GET", headers={"User-Agent": "VGA-Visual-Verify/5.0"})
        with urllib.request.urlopen(req, timeout=12) as resp:
            assert resp.status == 200, f"HTTP {resp.status} for {url}"
            body = resp.read(256).decode("utf8", errors="ignore")
            assert "<svg" in body, f"Not SVG for {url}"
        return url

    with concurrent.futures.ThreadPoolExecutor(max_workers=20) as ex:
        list(ex.map(check_url, sorted(all_urls)))
    print("ALL URLs verified HTTP 200 OK & valid SVG!")


def enrich_all():
    parsed_files = []
    chosen_emojis = set()
    total_vocab = 0
    direct_count = 0
    in_unit_dups = 0

    for grade, path in DATA_FILES:
        prefix_text, data, suffix_text = parse_data_file(path, grade)
        for u in data["units"]:
            theme = pick_unit_theme(u["id"], u["title"], u.get("topic", ""))
            used_in_unit = set()
            for idx, v in enumerate(u["vocab"]):
                total_vocab += 1
                cands = get_candidates(v["word"], v["meaning"], theme)
                # Prefer first unused direct match, then first unused fallback, else first candidate
                picked = None
                for em, is_dir in cands:
                    if is_dir and em not in used_in_unit:
                        picked = (em, True)
                        break
                if picked is None:
                    for em, is_dir in cands:
                        if em not in used_in_unit:
                            picked = (em, is_dir)
                            break
                if picked is None:
                    picked = cands[idx % len(cands)]
                    in_unit_dups += 1

                em, is_dir = picked
                used_in_unit.add(em)
                chosen_emojis.add(em)
                if is_dir:
                    direct_count += 1
                v["visual"] = em
                v["visualDirect"] = bool(is_dir)
        parsed_files.append((grade, path, prefix_text, data, suffix_text))

    url_map = verify_urls_parallel(chosen_emojis)

    for grade, path, prefix_text, data, suffix_text in parsed_files:
        for u in data["units"]:
            for v in u["vocab"]:
                v["image"] = url_map[v["visual"]]
        # Preserve original file header comment up to window.APP_DATA.grades["X"] =
        orig_text = path.read_text(encoding="utf8")
        idx = orig_text.index(prefix_text)
        header = orig_text[:idx]
        new_text = header + prefix_text + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
        path.write_text(new_text, encoding="utf8")
        print(f"Updated {path.name}: {len(data['units'])} units, {sum(len(u['vocab']) for u in data['units'])} vocab items")

    print(
        f"Summary: total_vocab={total_vocab}, direct_match={direct_count} ({direct_count*100//total_vocab}%), "
        f"in_unit_duplicates={in_unit_dups}, unique_verified_svgs={len(url_map)}"
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify-only", action="store_true", help="Verify existing data-*.js URLs without modifying files")
    args = parser.parse_args()
    if args.verify_only:
        verify_existing()
    else:
        enrich_all()
