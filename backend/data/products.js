// Élanor product catalog — dummy but realistic data for demo/dev purposes.
// Prices in INR (₹), positioned in the middle-premium D2C band per brand research
// (₹149–599 core catalog, ₹800+ for gifting/ritual sets).

const wellness = [
  {
    slug: "ashwagandha-root-powder",
    name: "Ashwagandha Root Powder",
    category: "wellness",
    price: 399,
    weight: "100g",
    form: "Powder",
    rating: 4.7,
    reviewCount: 1284,
    tagline: "For calm nerves and steady energy.",
    shortDescription:
      "A daily adaptogen ritual to ease stress and support steady, natural energy.",
    description:
      "Ashwagandha has been part of Indian daily wellness for centuries, valued as a grounding root that helps the body meet stress with more ease. Our root powder is sun-dried, stone-ground, and tested for purity — a small ritual you can fold into your morning milk or evening wind-down.",
    benefits: [
      "Supports the body's natural response to daily stress",
      "Encourages restful, uninterrupted sleep",
      "Helps sustain steady energy through the day",
      "Supports overall strength and stamina",
    ],
    usage:
      "Mix ½ teaspoon (approx. 3g) into warm milk, water, or a smoothie once daily, preferably at night. Start with a smaller amount and build up gradually.",
    ingredients: "100% Withania somnifera (Ashwagandha) root, stone-ground.",
    tags: ["mind", "energy"],
  },
  {
    slug: "moringa-leaf-powder",
    name: "Moringa Leaf Powder",
    category: "wellness",
    price: 299,
    weight: "100g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 642,
    tagline: "A daily dose of green nourishment.",
    shortDescription:
      "Shade-dried moringa leaves, rich in everyday nutrients your body reaches for.",
    description:
      "Known as a 'miracle tree' across Indian households, moringa leaves are shade-dried slowly to hold onto their natural nutrient density. A gentle, green ritual for those who want their wellness to feel like food, not medicine.",
    benefits: [
      "A natural source of everyday micronutrients",
      "Supports overall immunity and vitality",
      "Nourishes skin and hair from within",
      "Gentle enough for daily, sustained use",
    ],
    usage:
      "Stir 1 teaspoon into water, juice, or your morning smoothie. Can also be added to soups and dals.",
    ingredients: "100% Moringa oleifera leaf powder, shade-dried.",
    tags: ["body", "natural"],
  },
  {
    slug: "amla-powder",
    name: "Amla Powder",
    category: "wellness",
    price: 249,
    weight: "100g",
    form: "Powder",
    rating: 4.6,
    reviewCount: 918,
    tagline: "Nature's own vitamin C ritual.",
    shortDescription:
      "Sun-dried Indian gooseberry, a timeless ritual for immunity, skin and hair.",
    description:
      "Amla is one of Ayurveda's most trusted daily fruits — tart, cooling, and rich in natural vitamin C. We sun-dry and finely grind whole amla so the ritual is as simple as a spoon in warm water each morning.",
    benefits: [
      "A natural source of vitamin C",
      "Supports healthy digestion",
      "Nourishes hair strength and shine",
      "Supports skin clarity from within",
    ],
    usage:
      "Mix 1 teaspoon in warm water on an empty stomach, or blend into your morning juice.",
    ingredients: "100% sun-dried Phyllanthus emblica (Amla) fruit powder.",
    tags: ["body", "natural"],
  },
  {
    slug: "shatavari-root-powder",
    name: "Shatavari Root Powder",
    category: "wellness",
    price: 349,
    weight: "100g",
    form: "Powder",
    rating: 4.6,
    reviewCount: 511,
    tagline: "A woman's ritual of balance.",
    shortDescription:
      "A gentle, traditional root ritual to support hormonal balance and vitality.",
    description:
      "Shatavari, literally 'she who possesses a hundred roots', has long been reserved for women's daily wellness in Ayurveda. Our root powder is dried and milled to a fine texture, easy to fold into milk or warm water each day.",
    benefits: [
      "Supports hormonal balance and overall vitality",
      "Traditionally used to support women through every life stage",
      "Nourishes and soothes from within",
      "Supports healthy digestion",
    ],
    usage:
      "Mix ½ teaspoon into warm milk or water, once daily, ideally in the morning.",
    ingredients: "100% Asparagus racemosus (Shatavari) root powder.",
    tags: ["body", "mind"],
  },
  {
    slug: "beetroot-powder",
    name: "Beetroot Powder",
    category: "wellness",
    price: 299,
    weight: "100g",
    form: "Powder",
    rating: 4.4,
    reviewCount: 388,
    tagline: "Colour, iron and everyday stamina.",
    shortDescription:
      "Dehydrated beetroot for natural stamina, healthy blood flow and glow.",
    description:
      "Beetroot has quietly powered endurance rituals for generations. Our slow-dehydrated powder keeps its deep colour and earthy sweetness — stir it into a glass of water for a ritual that looks as good as it feels.",
    benefits: [
      "Supports natural stamina and everyday energy",
      "Supports healthy blood flow",
      "A natural source of dietary fibre",
      "Adds a gentle, wholesome sweetness",
    ],
    usage:
      "Mix 1 teaspoon into water, juice or a smoothie. Can also be whisked into batters and soups.",
    ingredients: "100% dehydrated beetroot (Beta vulgaris) powder.",
    tags: ["energy", "body"],
  },
  {
    slug: "wheatgrass-powder",
    name: "Wheatgrass Powder",
    category: "wellness",
    price: 349,
    weight: "100g",
    form: "Powder",
    rating: 4.3,
    reviewCount: 276,
    tagline: "A green ritual, freshly cut.",
    shortDescription:
      "Young wheatgrass, harvested and dried to hold its chlorophyll-rich green.",
    description:
      "Harvested at its most tender stage and low-temperature dried to protect its natural chlorophyll, our wheatgrass powder is a quiet daily green ritual — best taken first thing, on an empty stomach.",
    benefits: [
      "A natural source of chlorophyll and everyday nutrients",
      "Supports the body's natural detox rhythms",
      "Supports overall energy and vitality",
      "A gentle addition to a plant-forward routine",
    ],
    usage:
      "Mix ½ teaspoon in water on an empty stomach each morning. Best enjoyed fresh, not stored once mixed.",
    ingredients: "100% dried young wheatgrass (Triticum aestivum) powder.",
    tags: ["natural", "energy"],
  },
  {
    slug: "spirulina-powder",
    name: "Spirulina Powder",
    category: "wellness",
    price: 399,
    weight: "100g",
    form: "Powder",
    rating: 4.4,
    reviewCount: 349,
    tagline: "Deep-green nourishment, in one spoon.",
    shortDescription:
      "Blue-green algae, rich in plant protein, for a quiet daily energy ritual.",
    description:
      "Spirulina is one of the most concentrated plant foods available — a deep, mineral-green ritual for those building a plant-forward lifestyle. We test every batch for purity given its algae origin.",
    benefits: [
      "A natural source of plant protein",
      "Supports steady, sustained energy",
      "Supports the body's natural immunity",
      "A concentrated, whole-food addition to smoothies",
    ],
    usage:
      "Start with ¼ teaspoon in water or a smoothie, building up to ½ teaspoon daily as your body adjusts.",
    ingredients: "100% Spirulina platensis algae powder.",
    tags: ["energy", "body"],
  },
  {
    slug: "giloy-powder",
    name: "Giloy Powder",
    category: "wellness",
    price: 299,
    weight: "100g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 402,
    tagline: "The 'root of immortality', in daily form.",
    shortDescription:
      "A bitter, grounding stem ritual, traditionally kept close through every season.",
    description:
      "Giloy stem is sun-dried and milled into a fine, earthy powder — a staple of Indian households through changing seasons. Its bitterness is part of the ritual; take it with warm water each morning.",
    benefits: [
      "Supports the body's natural immunity",
      "Traditionally used to support seasonal wellness",
      "Supports healthy digestion",
      "A grounding daily ritual through the year",
    ],
    usage: "Mix ½ teaspoon into warm water, once daily, preferably in the morning.",
    ingredients: "100% Tinospora cordifolia (Giloy) stem powder.",
    tags: ["natural", "body"],
  },
  {
    slug: "triphala-powder",
    name: "Triphala Powder",
    category: "wellness",
    price: 249,
    weight: "100g",
    form: "Powder",
    rating: 4.6,
    reviewCount: 754,
    tagline: "Three fruits, one gentle nightly ritual.",
    shortDescription:
      "Amla, Bibhitaki and Haritaki — Ayurveda's classic evening digestive ritual.",
    description:
      "Triphala means 'three fruits' — a balanced blend that has closed the Indian day for generations. Taken warm before bed, it is less a supplement than a small act of care at the end of the day.",
    benefits: [
      "Supports healthy, regular digestion",
      "Supports the body's natural detox rhythms",
      "A gentle, time-tested nightly ritual",
      "Supports overall gut comfort",
    ],
    usage: "Mix ½ teaspoon into warm water and take 30 minutes before bed.",
    ingredients:
      "Amla (Phyllanthus emblica), Bibhitaki (Terminalia bellirica), Haritaki (Terminalia chebula) — equal parts.",
    tags: ["body", "natural"],
  },
  {
    slug: "sattu-protein-mix",
    name: "Sattu Protein Mix",
    category: "wellness",
    price: 399,
    weight: "250g",
    form: "Roasted flour mix",
    rating: 4.5,
    reviewCount: 233,
    tagline: "A roasted-grain ritual, built for real mornings.",
    shortDescription:
      "Roasted gram flour blend — a traditional, plant-protein breakfast in a glass.",
    description:
      "Long before protein shakes, there was sattu — roasted Bengal gram, ground fine, mixed into a cooling or warming drink depending on the season. We keep the recipe honest: no added sugar, no fillers.",
    benefits: [
      "A wholefood source of plant protein",
      "Keeps you fuller for longer through busy mornings",
      "Supports steady, sustained energy",
      "A traditional, no-fuss breakfast ritual",
    ],
    usage:
      "Whisk 2–3 tablespoons into water with a pinch of salt or jaggery, morning or evening.",
    ingredients: "100% roasted Bengal gram (chana) flour.",
    tags: ["body", "energy"],
  },
  {
    slug: "kaunch-beej-powder",
    name: "Kaunch Beej Powder",
    category: "wellness",
    price: 349,
    weight: "100g",
    form: "Powder",
    rating: 4.3,
    reviewCount: 198,
    tagline: "A traditional strength ritual.",
    shortDescription:
      "Velvet bean seed powder, valued in Ayurveda for stamina and vitality.",
    description:
      "Kaunch beej, or velvet bean, has a long-standing place in traditional strength and vitality rituals. Our seeds are cleaned, roasted lightly and stone-ground for a smooth, easy-to-take powder.",
    benefits: [
      "Traditionally used to support strength and stamina",
      "Supports overall vitality",
      "Supports a calm, balanced mood",
      "A grounding addition to a daily routine",
    ],
    usage: "Mix ½ teaspoon into warm milk, once daily.",
    ingredients: "100% Mucuna pruriens (Kaunch/Velvet bean) seed powder.",
    tags: ["energy", "mind"],
  },
  {
    slug: "safed-musli-powder",
    name: "Safed Musli Powder",
    category: "wellness",
    price: 599,
    weight: "100g",
    form: "Powder",
    rating: 4.4,
    reviewCount: 141,
    tagline: "A rare root, reserved for restoration.",
    shortDescription:
      "A prized restorative root, traditionally used to support strength and stamina.",
    description:
      "Safed Musli is a slower-growing, more precious root in the Ayurvedic pharmacy — traditionally reserved for restoration and everyday vitality. We source it carefully and mill it fresh in small batches.",
    benefits: [
      "Traditionally used to support strength and vitality",
      "Supports the body's natural recovery",
      "Supports steady, sustained energy",
      "A restorative addition to a daily ritual",
    ],
    usage: "Mix ½ teaspoon into warm milk, once daily, preferably at night.",
    ingredients: "100% Chlorophytum borivilianum (Safed Musli) root powder.",
    tags: ["energy", "body"],
  },
  {
    slug: "pumpkin-seed-powder",
    name: "Pumpkin Seed Powder",
    category: "wellness",
    price: 329,
    weight: "150g",
    form: "Powder",
    rating: 4.3,
    reviewCount: 176,
    tagline: "A quiet seed, full of everyday nourishment.",
    shortDescription:
      "Roasted and milled pumpkin seeds — a wholefood addition to any daily ritual.",
    description:
      "Pumpkin seeds are gently roasted to bring out their nutty depth, then milled fine enough to fold into anything from smoothies to rotis — an easy, whole-food way to round out your day.",
    benefits: [
      "A natural source of plant protein and healthy fats",
      "Supports restful sleep when taken in the evening",
      "Supports skin and hair nourishment",
      "A versatile, wholefood kitchen staple",
    ],
    usage: "Stir 1 tablespoon into smoothies, milk, atta or oats.",
    ingredients: "100% roasted pumpkin (Cucurbita pepo) seed powder.",
    tags: ["body", "natural"],
  },
  {
    slug: "flaxseed-powder",
    name: "Flaxseed Powder",
    category: "wellness",
    price: 249,
    weight: "200g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 289,
    tagline: "A small seed, a steady daily habit.",
    shortDescription:
      "Cold-milled flaxseed, an easy daily ritual for digestion and everyday glow.",
    description:
      "Flaxseed has quietly earned its place as one of the most trusted daily seeds — cold-milled to protect its natural oils, easy to fold into almost anything you already eat.",
    benefits: [
      "Supports healthy, regular digestion",
      "A natural source of everyday plant nutrients",
      "Supports skin and hair from within",
      "An easy, versatile daily addition",
    ],
    usage: "Add 1 tablespoon to smoothies, curd, oats or salads daily.",
    ingredients: "100% cold-milled flaxseed (Linum usitatissimum) powder.",
    tags: ["body", "natural"],
  },
  {
    slug: "herbal-detox-blend",
    name: "Herbal Detox Blend",
    category: "wellness",
    price: 449,
    weight: "100g",
    form: "Powder blend",
    rating: 4.4,
    reviewCount: 322,
    tagline: "A gentle reset, in a warm cup.",
    shortDescription:
      "A blend of giloy, triphala and neem — a slow, gentle everyday reset ritual.",
    description:
      "Some days ask for a reset, not a routine overhaul. Our detox blend brings together three time-tested Ayurvedic herbs into one warm, easy ritual — best enjoyed as a quiet pause in the day.",
    benefits: [
      "Supports the body's natural detox rhythms",
      "Supports healthy digestion and gut comfort",
      "Supports clear, calm skin",
      "A gentle, grounding daily reset",
    ],
    usage: "Mix ½ teaspoon into warm water, once daily, any time of day.",
    ingredients:
      "Giloy (Tinospora cordifolia), Triphala blend, Neem (Azadirachta indica) leaf.",
    tags: ["natural", "body"],
  },
];

const beauty = [
  {
    slug: "multani-mitti-powder",
    name: "Multani Mitti",
    category: "beauty",
    price: 199,
    weight: "200g",
    form: "Clay powder",
    rating: 4.6,
    reviewCount: 1042,
    tagline: "Sunday clay, the way nani made it.",
    shortDescription:
      "Sun-dried Fuller's earth for a deep-clean, oil-balancing face and hair ritual.",
    description:
      "Multani mitti is the original Sunday ritual — a clay mask that draws out the week before it. Ours is sun-dried and sifted fine, ready to mix into whatever your skin asks for that day: rose water, curd, or plain water.",
    benefits: [
      "Gently draws out excess oil and impurities",
      "Leaves skin feeling clean and cool",
      "Can be used on scalp for an oil-balancing hair ritual",
      "A gentle, once- or twice-weekly reset",
    ],
    usage:
      "Mix 2 tablespoons with rose water or plain water into a smooth paste. Apply, leave for 10–15 minutes, and rinse before it fully dries.",
    ingredients: "100% sun-dried Fuller's earth (Multani mitti).",
    tags: ["natural"],
  },
  {
    slug: "orange-peel-powder",
    name: "Orange Peel Powder",
    category: "beauty",
    price: 229,
    weight: "100g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 587,
    tagline: "A citrus brightening ritual.",
    shortDescription:
      "Sun-dried orange peel, a natural exfoliant for everyday radiance.",
    description:
      "We dry orange peels slowly to preserve their natural citrus oils, then grind them fine for a bright, gently exfoliating face pack — a small dose of sunshine for dull, tired mornings.",
    benefits: [
      "Gently exfoliates for a brighter look",
      "Helps even out skin tone over time",
      "Naturally fragrant, uplifting ritual",
      "Suits normal to oily skin",
    ],
    usage:
      "Mix 1 tablespoon with curd or honey into a paste. Apply for 10–15 minutes, then rinse with lukewarm water.",
    ingredients: "100% sun-dried orange (Citrus sinensis) peel powder.",
    tags: ["natural"],
  },
  {
    slug: "rose-powder",
    name: "Rose Powder",
    category: "beauty",
    price: 249,
    weight: "100g",
    form: "Powder",
    rating: 4.7,
    reviewCount: 468,
    tagline: "Petals, dried slow, for a soft glow.",
    shortDescription:
      "Whole dried rose petals, milled fine, for a cooling, soothing skin ritual.",
    description:
      "Shade-dried rose petals hold onto their gentle fragrance and softening quality — a calming addition to any face pack, especially for skin that needs reassurance more than intensity.",
    benefits: [
      "Soothes and cools the skin",
      "Adds a natural, soft glow",
      "Suits sensitive and dry skin types",
      "A calming, fragrant ritual",
    ],
    usage:
      "Mix 1 tablespoon with rose water or milk into a paste. Apply for 15 minutes, then rinse.",
    ingredients: "100% shade-dried rose (Rosa damascena) petal powder.",
    tags: ["natural"],
  },
  {
    slug: "neem-powder",
    name: "Neem Powder",
    category: "beauty",
    price: 199,
    weight: "100g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 512,
    tagline: "The elder's answer to breakouts.",
    shortDescription:
      "Pure neem leaf powder, a trusted household ritual for clear, calm skin.",
    description:
      "Neem has been the household answer to skin troubles for generations. Our leaves are shade-dried and milled fine — a purifying face pack ingredient best paired with a lighter carrier like rose water.",
    benefits: [
      "Supports clear, blemish-free-looking skin",
      "Helps calm and purify oily skin",
      "A trusted, traditional household remedy",
      "Can be used on scalp for a purifying hair ritual",
    ],
    usage:
      "Mix 1 tablespoon with rose water into a paste. Apply for 10 minutes and rinse with cool water.",
    ingredients: "100% shade-dried neem (Azadirachta indica) leaf powder.",
    tags: ["natural"],
  },
  {
    slug: "chandan-powder",
    name: "Chandan Powder",
    category: "beauty",
    price: 349,
    weight: "50g",
    form: "Powder",
    rating: 4.7,
    reviewCount: 389,
    tagline: "Sandalwood, the quiet luxury of Ayurveda.",
    shortDescription:
      "Pure sandalwood powder, a cooling, fragrant ritual passed down for generations.",
    description:
      "Chandan is Ayurveda's original quiet luxury — a cooling, deeply fragrant wood ground fine for skin that needs calm. A little goes a long way; this is a ritual to slow down for.",
    benefits: [
      "Cools and soothes the skin",
      "Adds a natural, subtle radiance",
      "Long valued for its calming fragrance",
      "Suits most skin types, including sensitive skin",
    ],
    usage:
      "Mix 1 teaspoon with rose water or milk into a paste. Apply for 15–20 minutes, then rinse gently.",
    ingredients: "100% pure sandalwood (Santalum album) powder.",
    tags: ["natural"],
  },
  {
    slug: "henna-powder",
    name: "Henna Powder",
    category: "beauty",
    price: 229,
    weight: "150g",
    form: "Powder",
    rating: 4.6,
    reviewCount: 731,
    tagline: "Your hair's oldest, most loyal ritual.",
    shortDescription:
      "Triple-sifted henna leaves for natural colour, shine and scalp nourishment.",
    description:
      "Henna is the original hair ritual — a slow Sunday afternoon spent in colour, condition and care. Ours is triple-sifted for a smooth paste and a fine, even application every time.",
    benefits: [
      "Adds natural reddish tones and shine",
      "Conditions hair from root to tip",
      "Supports a healthy, balanced scalp",
      "A time-tested, chemical-free colour ritual",
    ],
    usage:
      "Mix with warm water into a smooth paste, rest for 2–4 hours, then apply for 1–2 hours before rinsing thoroughly.",
    ingredients: "100% pure henna (Lawsonia inermis) leaf powder.",
    tags: ["natural"],
  },
  {
    slug: "indigo-powder",
    name: "Indigo Powder",
    category: "beauty",
    price: 249,
    weight: "150g",
    form: "Powder",
    rating: 4.4,
    reviewCount: 298,
    tagline: "Henna's deeper, darker companion.",
    shortDescription:
      "Pure indigo leaf powder, traditionally layered over henna for deeper tones.",
    description:
      "Indigo is henna's quiet partner — layered on top to deepen and darken natural colour without a single drop of chemical dye. A ritual for those playing the long, patient game with grey hair.",
    benefits: [
      "Deepens natural hair colour over henna",
      "Supports scalp health and shine",
      "A fully chemical-free colour ritual",
      "Best used in combination with henna",
    ],
    usage:
      "Apply over henna-treated hair once henna has been rinsed and hair is towel-dried. Mix with warm water, apply for 1 hour, then rinse.",
    ingredients: "100% pure indigo (Indigofera tinctoria) leaf powder.",
    tags: ["natural"],
  },
  {
    slug: "shikakai-powder",
    name: "Shikakai Powder",
    category: "beauty",
    price: 219,
    weight: "150g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 412,
    tagline: "The original 'fruit for hair'.",
    shortDescription:
      "A gentle, traditional cleanser for hair — softer than any shampoo.",
    description:
      "Shikakai literally translates to 'fruit for hair' — a mild, foam-light cleanser that Indian households have trusted for generations, long before shampoo bottles existed.",
    benefits: [
      "Gently cleanses without stripping natural oils",
      "Supports soft, manageable hair",
      "Suits regular, gentle-wash hair routines",
      "Pairs well with reetha and amla",
    ],
    usage:
      "Mix 2–3 tablespoons with water into a paste, apply to wet hair and scalp, leave 10 minutes, then rinse thoroughly.",
    ingredients: "100% Acacia concinna (Shikakai) pod powder.",
    tags: ["natural"],
  },
  {
    slug: "reetha-powder",
    name: "Reetha Powder",
    category: "beauty",
    price: 219,
    weight: "150g",
    form: "Powder",
    rating: 4.3,
    reviewCount: 267,
    tagline: "Nature's own gentle foam.",
    shortDescription:
      "Soap nut powder, a naturally sudsing cleanse for hair and scalp.",
    description:
      "Reetha, or soap nut, foams gently on contact with water — nature's own, mild cleanser. A quiet counterpoint to sulphate shampoos, best used as part of a rotation with shikakai and amla.",
    benefits: [
      "Naturally cleanses with a gentle foam",
      "Supports a balanced, healthy scalp",
      "Free from sulphates and synthetic foaming agents",
      "Suits most hair types",
    ],
    usage:
      "Soak 2 tablespoons in warm water overnight, mash and strain, then use the liquid to wash hair.",
    ingredients: "100% Sapindus mukorossi (Reetha/Soap nut) powder.",
    tags: ["natural"],
  },
  {
    slug: "bhringraj-powder",
    name: "Bhringraj Powder",
    category: "beauty",
    price: 279,
    weight: "100g",
    form: "Powder",
    rating: 4.6,
    reviewCount: 356,
    tagline: "The 'king of hair' ritual.",
    shortDescription:
      "A traditional scalp ritual known in Ayurveda as the king of hair herbs.",
    description:
      "Bhringraj has earned its Ayurvedic title — 'king of hair' — through generations of use as a scalp oil and mask ingredient. Ours is shade-dried and finely milled for an easy weekly ritual.",
    benefits: [
      "Traditionally supports scalp nourishment",
      "Supports hair strength from root to tip",
      "Can be mixed into oils or hair masks",
      "A restorative, once-weekly ritual",
    ],
    usage:
      "Mix 2 tablespoons with warm coconut or sesame oil, massage into scalp, leave for 30–45 minutes, then wash.",
    ingredients: "100% Eclipta alba (Bhringraj) leaf powder.",
    tags: ["natural"],
  },
  {
    slug: "manjistha-powder",
    name: "Manjistha Powder",
    category: "beauty",
    price: 299,
    weight: "100g",
    form: "Powder",
    rating: 4.4,
    reviewCount: 214,
    tagline: "A root ritual for even, calm skin.",
    shortDescription:
      "A traditional blood-purifying root, valued for clear, even-toned skin.",
    description:
      "Manjistha's deep red root has a long-standing place in Ayurvedic skin rituals, traditionally valued for supporting clarity and evenness in the complexion over time.",
    benefits: [
      "Supports clear, even-toned skin",
      "Traditionally used to calm troubled skin",
      "Can be taken internally or used as a face pack",
      "A gentle, restorative addition to routines",
    ],
    usage:
      "As a face pack: mix 1 tablespoon with rose water, apply for 15 minutes, then rinse. Can also be taken as advised by a practitioner.",
    ingredients: "100% Rubia cordifolia (Manjistha) root powder.",
    tags: ["natural"],
  },
  {
    slug: "activated-charcoal-powder",
    name: "Activated Charcoal Powder",
    category: "beauty",
    price: 249,
    weight: "100g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 423,
    tagline: "A deep-clean, modern classic.",
    shortDescription:
      "Fine activated charcoal for a deep-cleansing face and scalp detox ritual.",
    description:
      "Activated charcoal draws impurities to the surface for a deep, satisfying clean — a modern addition to Élanor's shelf, made from natural coconut shell carbon and finely milled for smooth application.",
    benefits: [
      "Draws out impurities and excess oil",
      "Leaves skin feeling deeply clean",
      "Can double as a scalp-clarifying treatment",
      "Best used once or twice weekly",
    ],
    usage:
      "Mix 1 teaspoon with water or aloe gel into a paste. Apply for 10 minutes, then rinse thoroughly.",
    ingredients: "100% activated coconut shell charcoal powder.",
    tags: ["natural"],
  },
  {
    slug: "bridal-ubtan-mix",
    name: "Bridal Ubtan Mix",
    category: "beauty",
    price: 799,
    weight: "300g gift box",
    form: "Powder blend",
    rating: 4.8,
    reviewCount: 187,
    tagline: "A ritual, gifted whole.",
    shortDescription:
      "A seven-ingredient ubtan blend in a gift box — turmeric, chandan, rose and more.",
    description:
      "Ubtan is the original bridal glow ritual — turned here into a considered gift box for someone about to begin theirs. Seven ingredients, one warm ritual, presented in Élanor's signature ivory-and-gold packaging.",
    benefits: [
      "Gently exfoliates for natural radiance",
      "Softens and evens the look of skin",
      "A full pre-occasion ritual in one box",
      "Presented as a considered, giftable set",
    ],
    usage:
      "Mix 2 tablespoons with milk or rose water into a paste. Apply all over, massage gently in circular motions, leave 15 minutes, then rinse.",
    ingredients:
      "Turmeric, chandan, besan (gram flour), rose powder, orange peel, multani mitti, sandalwood oil (trace).",
    tags: ["natural", "gifting"],
  },
  {
    slug: "herbal-bath-powder",
    name: "Herbal Bath Powder",
    category: "beauty",
    price: 299,
    weight: "200g",
    form: "Powder",
    rating: 4.5,
    reviewCount: 231,
    tagline: "A shower, turned into a ritual.",
    shortDescription:
      "A full-body herbal cleanse blend — neem, multani mitti and rose, for daily use.",
    description:
      "Somewhere between soap and ubtan, our herbal bath powder turns an ordinary shower into a slower, more considered ritual — gentle enough for daily use, fragrant enough to notice.",
    benefits: [
      "Gently cleanses the whole body",
      "Leaves skin feeling soft, not stripped",
      "A calming, fragrant everyday ritual",
      "Suits daily or alternate-day use",
    ],
    usage:
      "Mix 2 tablespoons with water into a paste, apply all over damp skin, massage gently, then rinse.",
    ingredients: "Neem, multani mitti, rose powder, gram flour (besan).",
    tags: ["natural"],
  },
  {
    slug: "coffee-body-scrub",
    name: "Coffee Body Scrub",
    category: "beauty",
    price: 349,
    weight: "200g",
    form: "Scrub",
    rating: 4.6,
    reviewCount: 298,
    tagline: "A wake-up ritual for tired skin.",
    shortDescription:
      "Coarse coffee grounds and natural oils, for a brightening, energising scrub.",
    description:
      "Coffee is the one ritual that wakes both the mind and the skin — coarse, aromatic grounds blended with natural oils for a scrub that leaves skin smoother and mornings a little more alive.",
    benefits: [
      "Gently exfoliates rough, dull skin",
      "Helps improve the look of skin texture over time",
      "A grounding, aromatic self-care ritual",
      "Suits body use, 2–3 times weekly",
    ],
    usage:
      "Massage a small amount onto damp skin in circular motions for 2–3 minutes, then rinse with warm water.",
    ingredients: "Coffee (Coffea arabica) grounds, sugar, coconut oil, vitamin E.",
    tags: ["natural"],
  },
];

const chai = [
  {
    slug: "black-chai-masala-powder",
    name: "Black Chai Masala Powder",
    category: "chai",
    price: 349,
    weight: "150g",
    form: "Spice powder",
    rating: 4.8,
    reviewCount: 456,
    tagline: "Garam pani daalo. Powder daalo.",
    shortDescription:
      "A rich, traditional masala chai blend — cinnamon, cardamom, clove, ginger.",
    description:
      "This is the Élanor Chai Rituals sub-line: tradition-rooted, Ayurvedic, and dressed in Chai Black and gold instead of ivory and sage. Our Black Chai Masala Powder is an engraved-style blend of whole spices, ground fresh for a cup that tastes like home. Garam pani daalo. Powder daalo. Kadha ya kali chai, banke taiyar.",
    benefits: [
      "Boosts natural energy and immunity",
      "Aids digestion after meals",
      "A warming, grounding daily ritual",
      "Can be brewed as chai or a simple kadha",
    ],
    usage:
      "Add 1 teaspoon to boiling water or milk. Simmer 2–3 minutes with tea leaves for chai, or on its own for a kadha. Strain and enjoy.",
    ingredients:
      "Cinnamon, cardamom, clove, dry ginger, black pepper, tulsi, star anise.",
    tags: ["energy", "natural"],
  },
];

const products = [...wellness, ...beauty, ...chai].map((p, i) => ({
  id: i + 1,
  ...p,
}));

module.exports = { products };
