/**
 * CATALOGUE — edit this file when the real products arrive.
 *
 * Prices are in rupees.
 * To add a product: copy an object, give it a new slug, and list concern slugs.
 * To add a concern: add it under `concerns`, then tag at least two products.
 * Slugs become the page address, so change them only before you share links.
 */

export type Category = "skin" | "hair";
export type Tone = "clay" | "sage" | "sand" | "mist" | "ink" | "honey" | "rose";
export type VesselKind = "bottle" | "jar" | "tube" | "pump";

export const concerns = [
  {
    slug: "acne",
    name: "Acne & breakouts",
    category: "skin",
    detail:
      "Everyday care for spots, clogged pores, and skin that shines by afternoon. Deep, painful, or scarring acne needs a dermatologist; these formulas are only the gentle part of a routine.",
  },
  {
    slug: "oily-skin",
    name: "Oily skin",
    category: "skin",
    detail:
      "For skin that feels slick by midday and looks shiny in photos. Light textures, a proper cleanse, and sunscreen that does not feel heavy.",
  },
  {
    slug: "dry-skin",
    name: "Dry & dehydrated skin",
    category: "skin",
    detail:
      "For tightness after washing, flakes, and makeup that catches. These formulas lean on cushion and a short routine, not a long shelf of acids.",
  },
  {
    slug: "sensitive-skin",
    name: "Sensitive skin",
    category: "skin",
    detail:
      "For skin that stings, blotches, or complains at fragrance and hot water. Keep the steps few, and pause anything that burns.",
  },
  {
    slug: "eczema-prone",
    name: "Eczema-prone skin",
    category: "skin",
    detail:
      "Comfort for skin that gets dry, itchy, and easily upset. This is daily care beside a dermatologist’s plan, not a treatment for eczema.",
  },
  {
    slug: "psoriasis-prone",
    name: "Psoriasis-prone skin",
    category: "skin",
    detail:
      "Soft care for skin that feels tight and scaly. Thick plaques, pain, or sudden spread belong with a dermatologist.",
  },
  {
    slug: "pigmentation",
    name: "Pigmentation & dark spots",
    category: "skin",
    detail:
      "For marks left after spots, sun, or a scratch. Evening tone is slow work, and it unravels without daily sunscreen.",
  },
  {
    slug: "melasma",
    name: "Melasma",
    category: "skin",
    detail:
      "For patchy pigment on the cheeks, forehead, or upper lip. These are supportive formulas. Melasma is stubborn and is best guided by a dermatologist.",
  },
  {
    slug: "redness",
    name: "Redness & rosacea-prone skin",
    category: "skin",
    detail:
      "For flushing, visible warmth, and skin that dislikes scrubs. Cool the routine down: mild cleanse, a calm serum, a plain moisturiser.",
  },
  {
    slug: "aging",
    name: "Lines & firmness",
    category: "skin",
    detail:
      "For fine lines, crepey texture, and skin that wants more cushion. Night care and daily sun protection do more than a crowded shelf.",
  },
  {
    slug: "sun-care",
    name: "Sun care",
    category: "skin",
    detail:
      "A mineral screen for pigment, sensitivity, and anyone on a brightening routine. Reapply when the day is long and the sun is direct.",
  },
  {
    slug: "texture",
    name: "Texture & marks",
    category: "skin",
    detail:
      "For roughness, leftover marks, and skin that looks uneven in raking light. Polish gently. Raised or changing marks should be seen by a doctor.",
  },
  {
    slug: "dark-circles",
    name: "Dark circles",
    category: "skin",
    detail:
      "For shadows, creasing, and a tired look under the eyes. Creams soften the look; hollows and allergies have other causes.",
  },
  {
    slug: "barrier",
    name: "Barrier support",
    category: "skin",
    detail:
      "For skin that feels raw after actives, weather, or too much washing. A bland cleanse and a balm are the whole idea.",
  },
  {
    slug: "body-skin",
    name: "Body skin",
    category: "skin",
    detail:
      "Dry shins, rough arms, and body skin that is easy to forget. Lotion on damp skin, especially after a bath.",
  },
  {
    slug: "dullness",
    name: "Dullness",
    category: "skin",
    detail:
      "For a flat, tired look when nothing is quite ‘wrong’. Cleanse, moisturise, and protect from the sun before adding more steps.",
  },
  {
    slug: "pores",
    name: "Visible pores",
    category: "skin",
    detail:
      "For pores that look larger around the nose and chin. You cannot erase them. A light cleanse and a gel can make them less obvious.",
  },
  {
    slug: "bumpy-body",
    name: "Rough & bumpy body skin",
    category: "skin",
    detail:
      "For sandpaper arms and thighs, including skin that feels like keratosis pilaris. Gentle smoothing, not harsh scrubs.",
  },
  {
    slug: "very-dry-patches",
    name: "Very dry patches",
    category: "skin",
    detail:
      "For heels, knuckles, and patches that stay rough after ordinary lotion. Seal them while the skin is still damp.",
  },
  {
    slug: "seborrheic-skin",
    name: "Seborrheic-prone skin",
    category: "skin",
    detail:
      "For flaky patches around the nose, brows, or hairline that return. This is comfort care. A dermatologist should guide medicated treatment.",
  },
  {
    slug: "hair-fall",
    name: "Hair fall & thinning",
    category: "hair",
    detail:
      "For extra hair in the shower and a parting that looks wider. Shed can follow illness, diet, or hormones. These formulas support the scalp; they do not treat alopecia.",
  },
  {
    slug: "dandruff",
    name: "Dandruff & flakes",
    category: "hair",
    detail:
      "For white flakes on the scalp and shoulders. Wash regularly and give a mask time on the scalp. Thick scale or soreness needs a doctor.",
  },
  {
    slug: "oily-scalp",
    name: "Oily scalp",
    category: "hair",
    detail:
      "For roots that look wet a day after washing. Cleanse the scalp, and keep heavy oils off the roots.",
  },
  {
    slug: "dry-hair",
    name: "Dry & damaged hair",
    category: "hair",
    detail:
      "For lengths that feel rough, dull, or thirsty. Moisture belongs on the hair shaft; the scalp may want something lighter.",
  },
  {
    slug: "itchy-scalp",
    name: "Itchy scalp",
    category: "hair",
    detail:
      "For a scalp you keep scratching. Rule out a tight style, a new product, or a flare that needs medical care.",
  },
  {
    slug: "sensitive-scalp",
    name: "Sensitive scalp",
    category: "hair",
    detail:
      "For tingling, tightness, and scalps that dislike fragrance. A mild wash and a leave-on lotion are enough to start.",
  },
  {
    slug: "psoriasis-scalp",
    name: "Psoriasis-prone scalp",
    category: "hair",
    detail:
      "For thick flakes along the hairline and a scalp that feels tight. This is softening care beside a dermatologist’s treatment, not a cure.",
  },
  {
    slug: "frizz",
    name: "Frizz",
    category: "hair",
    detail:
      "For hair that swells in humidity and will not sit. Seal the lengths after washing, and skip rough towel-drying.",
  },
  {
    slug: "color-treated",
    name: "Colour-treated hair",
    category: "hair",
    detail:
      "For hair that has been dyed, lightened, or chemically smoothed. Wash less hot, and use a mask when the lengths feel porous.",
  },
  {
    slug: "breakage",
    name: "Breakage & split ends",
    category: "hair",
    detail:
      "For short broken pieces and ends that fray. Oil and a trim do more than a product that promises to glue the ends back.",
  },
  {
    slug: "greying",
    name: "Early greying",
    category: "hair",
    detail:
      "For hair that is losing pigment sooner than you expected. These conditioners soften the look of grey strands. They do not restore colour.",
  },
  {
    slug: "hair-growth",
    name: "Hair growth support",
    category: "hair",
    detail:
      "Scalp care for people who want density to look fuller over time. Growth has many causes. A dermatologist can check shedding that worries you.",
  },
  {
    slug: "limp-hair",
    name: "Flat, limp hair",
    category: "hair",
    detail:
      "For hair that falls flat at the roots by lunch. A light foam at the roots, and conditioner kept off the scalp.",
  },
  {
    slug: "scalp-buildup",
    name: "Scalp buildup",
    category: "hair",
    detail:
      "For product, oil, and sweat that leave the scalp dull and heavy. A proper scalp wash, then a lighter style routine.",
  },
  {
    slug: "postpartum-shed",
    name: "Postpartum & seasonal shed",
    category: "hair",
    detail:
      "For the heavy shed after pregnancy or a change of season. It often eases. Sudden bald patches should be seen by a doctor.",
  },
] as const;

export type Concern = (typeof concerns)[number];
export type ConcernSlug = Concern["slug"];

export type Product = {
  slug: string;
  name: string;
  type: string;
  category: Category;
  price: number;
  size: string;
  concerns: ConcernSlug[];
  summary: string;
  description: string;
  howToUse: string[];
  ingredients: string;
  rating: number;
  reviews: number;
  tone: Tone;
  vessel: VesselKind;
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "quiet-milk-cleanser",
    name: "Quiet Milk Cleanser",
    type: "Cleanser",
    category: "skin",
    price: 890,
    size: "150 ml",
    concerns: ["sensitive-skin", "eczema-prone", "dry-skin", "barrier", "redness", "seborrheic-skin", "very-dry-patches"],
    summary: "A low-foam milk for skin that stings at ordinary face wash.",
    description:
      "It lifts sunscreen and the day off without the tight feeling that follows a foaming gel. Useful when the barrier is already annoyed.",
    howToUse: [
      "Massage over dry or damp skin, morning and night.",
      "Rinse with lukewarm water and pat dry.",
      "Follow with moisturiser while the skin is still slightly damp.",
    ],
    ingredients: "Aqua, glycerin, oat extract, squalane, panthenol.",
    rating: 4.8,
    reviews: 186,
    tone: "sage",
    vessel: "tube",
  },
  {
    slug: "clarifying-gel-cleanser",
    name: "Clarifying Gel Cleanser",
    type: "Cleanser",
    category: "skin",
    price: 760,
    size: "150 ml",
    concerns: ["acne", "oily-skin", "dullness", "pores"],
    summary: "A clear gel that cleans shine without a squeaky finish.",
    description:
      "Meant for breakout-prone and oily skin that still wants to feel comfortable after rinsing. Use it once a day if a second wash feels harsh.",
    howToUse: [
      "Work a small amount over damp skin.",
      "Rinse well, especially around the hairline.",
      "Follow with a light moisturiser.",
    ],
    ingredients: "Aqua, glycerin, zinc pca, niacinamide, panthenol.",
    rating: 4.6,
    reviews: 142,
    tone: "mist",
    vessel: "tube",
  },
  {
    slug: "pore-veil-toner",
    name: "Pore Veil Toner",
    type: "Toner",
    category: "skin",
    price: 980,
    size: "100 ml",
    concerns: ["acne", "oily-skin", "texture", "pores"],
    summary: "A watery toner for pores that look obvious by evening.",
    description:
      "It is a prep step, not a scrub. Press it on after cleansing so the serum that follows sits evenly.",
    howToUse: [
      "After cleansing, press onto the face with clean hands.",
      "Avoid the immediate eye area.",
      "Continue with serum and moisturiser.",
    ],
    ingredients: "Aqua, niacinamide, witch hazel distillate, panthenol, glycerin.",
    rating: 4.5,
    reviews: 97,
    tone: "mist",
    vessel: "bottle",
  },
  {
    slug: "breakout-dot-serum",
    name: "Breakout Dot Serum",
    type: "Serum",
    category: "skin",
    price: 1240,
    size: "30 ml",
    concerns: ["acne", "oily-skin", "texture"],
    summary: "A light overnight serum for spots that keep returning.",
    description:
      "Spread a thin layer over breakout-prone areas, not only on the angry spot. If the skin peels or stings, use it on alternate nights.",
    howToUse: [
      "At night, after cleansing and toner.",
      "Use a pea-sized amount over the oily zones.",
      "Moisturise. Wear sunscreen the next morning.",
    ],
    ingredients: "Aqua, niacinamide, zinc pca, bakuchiol, glycerin.",
    rating: 4.7,
    reviews: 164,
    tone: "clay",
    vessel: "bottle",
    featured: true,
  },
  {
    slug: "even-tone-serum",
    name: "Even Tone Serum",
    type: "Serum",
    category: "skin",
    price: 1480,
    size: "30 ml",
    concerns: ["pigmentation", "melasma", "dullness", "sun-care"],
    summary: "A slow serum for marks that look darker than the skin around them.",
    description:
      "Pigment routines fail without sunscreen. Wear this underneath a mineral screen every morning, and give it weeks rather than days.",
    howToUse: [
      "Morning and night, after cleansing.",
      "Two or three drops over the face, avoiding the eyelids.",
      "Follow with moisturiser and, in the day, sunscreen.",
    ],
    ingredients: "Aqua, niacinamide, alpha-arbutin, tranexamic acid, glycerin.",
    rating: 4.8,
    reviews: 210,
    tone: "rose",
    vessel: "bottle",
    featured: true,
  },
  {
    slug: "calm-redness-serum",
    name: "Calm Redness Serum",
    type: "Serum",
    category: "skin",
    price: 1360,
    size: "30 ml",
    concerns: ["redness", "sensitive-skin", "eczema-prone"],
    summary: "A milky serum for skin that flushes and dislikes fuss.",
    description:
      "It is bland on purpose. Skip acids and scrubs on the nights you use it, and stop if warmth turns into stinging.",
    howToUse: [
      "After a milk cleanser, press over the face and neck.",
      "Use morning and night.",
      "Seal with a balm or cream.",
    ],
    ingredients: "Aqua, centella extract, panthenol, beta-glucan, glycerin.",
    rating: 4.7,
    reviews: 121,
    tone: "sage",
    vessel: "bottle",
  },
  {
    slug: "barrier-balm",
    name: "Barrier Balm",
    type: "Balm",
    category: "skin",
    price: 1120,
    size: "50 ml",
    concerns: ["barrier", "dry-skin", "eczema-prone", "psoriasis-prone", "sensitive-skin", "very-dry-patches"],
    summary: "A dense balm for skin that feels raw, tight, or newly overdone.",
    description:
      "Use it as the last step at night, or on patches that ordinary cream does not cover. It is plain enough to sit beside most routines.",
    howToUse: [
      "Warm a pea between the fingers.",
      "Press over damp skin, or only on dry patches.",
      "At night, this can be the last step.",
    ],
    ingredients: "Petrolatum, shea butter, squalane, ceramides, oat extract.",
    rating: 4.9,
    reviews: 233,
    tone: "honey",
    vessel: "jar",
    featured: true,
  },
  {
    slug: "cloud-cream",
    name: "Cloud Cream",
    type: "Moisturiser",
    category: "skin",
    price: 1290,
    size: "50 ml",
    concerns: ["dry-skin", "barrier", "aging", "dullness"],
    summary: "A cushioning cream for skin that drinks lotion and still feels dry.",
    description:
      "The texture is rich without a heavy perfume. It suits night, air-conditioning, and seasons that strip the face.",
    howToUse: [
      "Apply over serum on damp skin.",
      "Use more on the cheeks than the nose if you get oily.",
      "In the day, finish with sunscreen.",
    ],
    ingredients: "Aqua, glycerin, squalane, shea butter, ceramides, cholesterol.",
    rating: 4.8,
    reviews: 175,
    tone: "sand",
    vessel: "jar",
  },
  {
    slug: "light-gel-moisturiser",
    name: "Light Gel Moisturiser",
    type: "Moisturiser",
    category: "skin",
    price: 940,
    size: "50 ml",
    concerns: ["oily-skin", "acne", "dullness", "pores"],
    summary: "A water-gel for oily skin that still flakes if you skip moisturiser.",
    description:
      "It sinks in and leaves little film, so sunscreen and makeup sit more evenly. Dry cheeks can take a touch of cream on top.",
    howToUse: [
      "Use morning and night after serum.",
      "A pea is enough for the whole face.",
      "Follow with sunscreen during the day.",
    ],
    ingredients: "Aqua, glycerin, niacinamide, panthenol, hyaluronate.",
    rating: 4.6,
    reviews: 118,
    tone: "mist",
    vessel: "jar",
  },
  {
    slug: "daily-mineral-screen",
    name: "Daily Mineral Screen",
    type: "Sunscreen",
    category: "skin",
    price: 1180,
    size: "50 ml",
    concerns: ["sun-care", "pigmentation", "melasma", "aging", "sensitive-skin"],
    summary: "SPF 50 mineral screen for pigment, sensitivity, and every brightening routine.",
    description:
      "A soft tint takes the edge off the white cast. Shake it, use more than you think, and reapply if you are outdoors for hours.",
    howToUse: [
      "Shake. Apply two finger-lengths over the face and neck.",
      "Wait a minute before makeup.",
      "Reapply through a long day outside.",
    ],
    ingredients: "Zinc oxide, titanium dioxide, squalane, glycerin, iron oxides.",
    rating: 4.7,
    reviews: 198,
    tone: "sand",
    vessel: "tube",
    featured: true,
  },
  {
    slug: "night-repair-cream",
    name: "Night Repair Cream",
    type: "Night cream",
    category: "skin",
    price: 1640,
    size: "50 ml",
    concerns: ["aging", "texture", "barrier", "dullness"],
    summary: "An evening cream for lines, dullness, and skin that looks crepey.",
    description:
      "It is the last step after a serum. If you also use a leave-on exfoliant, alternate the nights rather than stacking both.",
    howToUse: [
      "At night, after serum.",
      "Massage a pearl over the face and neck.",
      "Keep it off the eyelids if they feel milia-prone.",
    ],
    ingredients: "Aqua, peptides, squalane, ceramides, niacinamide, glycerin.",
    rating: 4.8,
    reviews: 143,
    tone: "ink",
    vessel: "jar",
  },
  {
    slug: "eye-rest-concentrate",
    name: "Eye Rest Concentrate",
    type: "Eye cream",
    category: "skin",
    price: 1420,
    size: "15 ml",
    concerns: ["dark-circles", "aging"],
    summary: "A small cream for creasing and shadows under the eyes.",
    description:
      "It will not fill a hollow or fix allergies. Used nightly, it softens the look of dryness and fine lines in that thin skin.",
    howToUse: [
      "Tap a rice-grain amount under each eye.",
      "Stay on the bone, not on the waterline.",
      "Morning and night is enough.",
    ],
    ingredients: "Aqua, caffeine, peptides, niacinamide, squalane.",
    rating: 4.5,
    reviews: 88,
    tone: "rose",
    vessel: "jar",
  },
  {
    slug: "morning-eye-gel",
    name: "Morning Eye Gel",
    type: "Eye gel",
    category: "skin",
    price: 980,
    size: "15 ml",
    concerns: ["dark-circles", "dullness", "aging"],
    summary: "A cool gel for puffy, tired-looking eyes in the morning.",
    description:
      "Keep it in a cool room if you like the chill. It sits well under sunscreen and is lighter than the night concentrate.",
    howToUse: [
      "In the morning, tap under the eyes.",
      "Let it dry before sunscreen.",
      "Use the richer concentrate at night if the area is crepey.",
    ],
    ingredients: "Aqua, caffeine, aloe, glycerin, peptides.",
    rating: 4.4,
    reviews: 76,
    tone: "mist",
    vessel: "jar",
  },
  {
    slug: "texture-polish",
    name: "Texture Polish",
    type: "Exfoliant",
    category: "skin",
    price: 1080,
    size: "30 ml",
    concerns: ["texture", "pigmentation", "dullness", "acne", "pores", "bumpy-body"],
    summary: "A gentle leave-on polish for roughness and leftover marks.",
    description:
      "Two or three nights a week is plenty. Do not combine it with a breakout serum on the same evening if your skin is reactive.",
    howToUse: [
      "At night, on dry skin, after cleansing.",
      "Start twice a week.",
      "Moisturise after. Use sunscreen the next day.",
    ],
    ingredients: "Aqua, lactic acid, pha, niacinamide, panthenol.",
    rating: 4.6,
    reviews: 109,
    tone: "clay",
    vessel: "bottle",
  },
  {
    slug: "body-comfort-lotion",
    name: "Body Comfort Lotion",
    type: "Body lotion",
    category: "skin",
    price: 1050,
    size: "200 ml",
    concerns: ["body-skin", "dry-skin", "eczema-prone", "bumpy-body", "very-dry-patches"],
    summary: "A plain body lotion for shins, arms, and rough patches.",
    description:
      "It is meant for damp skin, when water is still on the surface. Heels may need the balm on top.",
    howToUse: [
      "After bathing, while the skin is damp.",
      "Sweep over arms, legs, and torso.",
      "Seal very dry spots with Barrier Balm.",
    ],
    ingredients: "Aqua, glycerin, shea butter, ceramides, colloidal oatmeal.",
    rating: 4.7,
    reviews: 132,
    tone: "sand",
    vessel: "pump",
  },
  {
    slug: "flake-calm-cream",
    name: "Flake Calm Cream",
    type: "Cream",
    category: "skin",
    price: 1220,
    size: "75 ml",
    concerns: ["psoriasis-prone", "eczema-prone", "dry-skin", "body-skin", "seborrheic-skin", "very-dry-patches"],
    summary: "A rich cream for skin that flakes and feels tight.",
    description:
      "Use it on the face or body where the skin is scaly and uncomfortable. It does not replace prescribed care for psoriasis or eczema.",
    howToUse: [
      "Apply on damp skin, morning and night.",
      "Use a thicker layer on patches overnight.",
      "See a dermatologist if plaques thicken, crack, or spread.",
    ],
    ingredients: "Aqua, colloidal oatmeal, shea butter, ceramides, panthenol.",
    rating: 4.8,
    reviews: 154,
    tone: "sage",
    vessel: "jar",
  },
  {
    slug: "spot-fade-stick",
    name: "Spot Fade Stick",
    type: "Stick",
    category: "skin",
    price: 890,
    size: "8 g",
    concerns: ["pigmentation", "melasma", "texture"],
    summary: "A targeted stick for a single mark you do not want all over the face.",
    description:
      "Dab it on the spot, not the whole cheek. Keep using sunscreen, or the mark simply returns.",
    howToUse: [
      "At night, dot onto a dry, clean mark.",
      "Moisturise around it if the edges feel tight.",
      "Use sunscreen over the area every morning.",
    ],
    ingredients: "Squalane, niacinamide, alpha-arbutin, waxes, vitamin e.",
    rating: 4.5,
    reviews: 91,
    tone: "rose",
    vessel: "tube",
  },
  {
    slug: "root-density-tonic",
    name: "Root Density Tonic",
    type: "Scalp tonic",
    category: "hair",
    price: 1540,
    size: "60 ml",
    concerns: ["hair-fall", "hair-growth", "limp-hair", "postpartum-shed"],
    summary: "A leave-on tonic for a parting that looks wider than it used to.",
    description:
      "Massage it into the scalp and leave it. It will not stop a medical shed on its own. Pair it with a gentle wash and less heat.",
    howToUse: [
      "Part dry or damp hair in sections.",
      "Apply the dropper along the scalp and massage for a minute.",
      "Do not rinse. Style as usual.",
    ],
    ingredients: "Aqua, caffeine, niacinamide, panthenol, peptides.",
    rating: 4.6,
    reviews: 167,
    tone: "ink",
    vessel: "bottle",
    featured: true,
  },
  {
    slug: "scalp-balance-shampoo",
    name: "Scalp Balance Shampoo",
    type: "Shampoo",
    category: "hair",
    price: 820,
    size: "200 ml",
    concerns: ["dandruff", "oily-scalp", "itchy-scalp", "scalp-buildup"],
    summary: "A scalp shampoo for flakes, oil, and product that will not shift.",
    description:
      "Lather it on the scalp, not the ends. Leave it on for a minute so it actually meets the skin.",
    howToUse: [
      "Wet the hair. Massage into the scalp.",
      "Leave for one minute, then rinse.",
      "Condition the lengths only.",
    ],
    ingredients: "Aqua, gentle surfactants, piroctone olamine, zinc pca, panthenol.",
    rating: 4.6,
    reviews: 149,
    tone: "mist",
    vessel: "pump",
  },
  {
    slug: "gentle-oat-shampoo",
    name: "Gentle Oat Shampoo",
    type: "Shampoo",
    category: "hair",
    price: 860,
    size: "200 ml",
    concerns: ["sensitive-scalp", "psoriasis-scalp", "itchy-scalp", "dry-hair"],
    summary: "A mild wash for scalps that tingle, flake, or dislike fragrance.",
    description:
      "It is the quieter alternative to the balance shampoo. Helpful when the scalp is tight, including psoriasis-prone scalps that need softness first.",
    howToUse: [
      "Massage into a wet scalp.",
      "Rinse with lukewarm, not hot, water.",
      "Follow with conditioner on the lengths.",
    ],
    ingredients: "Aqua, gentle surfactants, colloidal oatmeal, glycerin, panthenol.",
    rating: 4.7,
    reviews: 128,
    tone: "sand",
    vessel: "pump",
  },
  {
    slug: "moisture-veil-conditioner",
    name: "Moisture Veil Conditioner",
    type: "Conditioner",
    category: "hair",
    price: 880,
    size: "200 ml",
    concerns: ["dry-hair", "frizz", "color-treated", "breakage"],
    summary: "A slip conditioner for lengths that feel rough after washing.",
    description:
      "Keep it off the roots if your scalp gets oily. Detangle with your fingers, then rinse until the hair feels clean, not coated.",
    howToUse: [
      "After shampoo, press through mid-lengths and ends.",
      "Wait two minutes.",
      "Rinse cool. Do not pile it on the scalp.",
    ],
    ingredients: "Aqua, cetearyl alcohol, shea butter, panthenol, argan oil.",
    rating: 4.8,
    reviews: 156,
    tone: "honey",
    vessel: "pump",
    featured: true,
  },
  {
    slug: "breakage-shield-oil",
    name: "Breakage Shield Oil",
    type: "Hair oil",
    category: "hair",
    price: 1160,
    size: "50 ml",
    concerns: ["breakage", "dry-hair", "frizz", "hair-fall", "postpartum-shed"],
    summary: "A few drops for ends that fray and lengths that snap.",
    description:
      "This is a finishing oil, not a scalp treatment. Use less than you want. Broken hair still needs a trim.",
    howToUse: [
      "Warm one or two drops in the palms.",
      "Smooth over dry or damp ends.",
      "Keep it off the roots unless your scalp is very dry.",
    ],
    ingredients: "Squalane, argan oil, camellia oil, vitamin e.",
    rating: 4.7,
    reviews: 139,
    tone: "honey",
    vessel: "bottle",
  },
  {
    slug: "flake-reset-mask",
    name: "Flake Reset Mask",
    type: "Scalp mask",
    category: "hair",
    price: 990,
    size: "150 ml",
    concerns: ["dandruff", "itchy-scalp", "oily-scalp", "scalp-buildup", "psoriasis-scalp"],
    summary: "A weekly scalp mask for flakes that a quick wash does not clear.",
    description:
      "Part the hair and put it on the scalp, then rinse thoroughly so it does not become tomorrow’s buildup.",
    howToUse: [
      "On a wash day, before or instead of a second shampoo.",
      "Massage into the scalp and leave for five minutes.",
      "Rinse well. Shampoo lightly if the hair feels coated.",
    ],
    ingredients: "Aqua, piroctone olamine, salicylic acid, panthenol, tea tree distillate.",
    rating: 4.5,
    reviews: 102,
    tone: "sage",
    vessel: "jar",
  },
  {
    slug: "strand-smooth-serum",
    name: "Strand Smooth Serum",
    type: "Hair serum",
    category: "hair",
    price: 1080,
    size: "40 ml",
    concerns: ["frizz", "color-treated", "breakage", "greying"],
    summary: "A light serum for frizz, flyaways, and porous lengths.",
    description:
      "It smooths the look of grey and colour-treated hair without a wet shine. A drop too much will make fine hair lank.",
    howToUse: [
      "On damp or dry hair, smooth a pump through the lengths.",
      "Avoid the roots if hair is fine.",
      "Style with low heat.",
    ],
    ingredients: "Cyclopentasiloxane, argan oil, dimethicone, vitamin e.",
    rating: 4.6,
    reviews: 117,
    tone: "rose",
    vessel: "bottle",
  },
  {
    slug: "color-guard-mask",
    name: "Color Guard Mask",
    type: "Hair mask",
    category: "hair",
    price: 1120,
    size: "150 ml",
    concerns: ["color-treated", "dry-hair", "frizz"],
    summary: "A weekly mask for hair that has been dyed or lightened.",
    description:
      "It replaces conditioner on the day you use it. Focus on the lengths that feel gummy or dull after colour.",
    howToUse: [
      "After shampoo, apply from ears downward.",
      "Leave for five to ten minutes.",
      "Rinse until the water runs clear.",
    ],
    ingredients: "Aqua, shea butter, keratin amino acids, panthenol, argan oil.",
    rating: 4.7,
    reviews: 96,
    tone: "rose",
    vessel: "jar",
  },
  {
    slug: "itch-relief-scalp-lotion",
    name: "Itch Relief Scalp Lotion",
    type: "Scalp lotion",
    category: "hair",
    price: 1280,
    size: "50 ml",
    concerns: ["itchy-scalp", "sensitive-scalp", "psoriasis-scalp", "dandruff"],
    summary: "A leave-on lotion for a scalp you cannot stop scratching.",
    description:
      "Put it on the skin of the scalp, not as a hair oil. If itch comes with swelling, hair loss in patches, or pain, get it seen.",
    howToUse: [
      "Part dry hair and apply to itchy areas.",
      "Massage lightly. Do not rinse.",
      "Use once a day until the scalp feels quiet.",
    ],
    ingredients: "Aqua, piroctone olamine, panthenol, menthol, glycerin.",
    rating: 4.5,
    reviews: 84,
    tone: "sage",
    vessel: "bottle",
  },
  {
    slug: "silver-soft-conditioner",
    name: "Silver Soft Conditioner",
    type: "Conditioner",
    category: "hair",
    price: 940,
    size: "200 ml",
    concerns: ["greying", "dry-hair", "frizz"],
    summary: "A conditioner that softens early grey hair and keeps it from looking wiry.",
    description:
      "It does not dye the hair or bring pigment back. It makes grey strands feel less rough and a little less flyaway.",
    howToUse: [
      "After shampoo, work through grey and dry lengths.",
      "Leave for two minutes.",
      "Rinse. Follow with a drop of serum if the air is dry.",
    ],
    ingredients: "Aqua, cetearyl alcohol, panthenol, violet pigment, argan oil.",
    rating: 4.4,
    reviews: 73,
    tone: "mist",
    vessel: "pump",
  },
  {
    slug: "volume-root-foam",
    name: "Volume Root Foam",
    type: "Foam",
    category: "hair",
    price: 1020,
    size: "150 ml",
    concerns: ["limp-hair", "hair-fall", "hair-growth", "postpartum-shed"],
    summary: "A light foam that lifts flat roots without crunch.",
    description:
      "Useful when density looks low and the hair lies flat. It is styling support, not a growth drug.",
    howToUse: [
      "Shake. Pump into the roots of damp hair.",
      "Blow-dry on a low setting, lifting with your fingers.",
      "Do not layer it on the same day as a heavy oil at the scalp.",
    ],
    ingredients: "Aqua, panthenol, rice protein, light polymers, glycerin.",
    rating: 4.5,
    reviews: 81,
    tone: "ink",
    vessel: "pump",
  },
];

export const skinConcerns = concerns.filter((concern) => concern.category === "skin");
export const hairConcerns = concerns.filter((concern) => concern.category === "hair");
export const featuredProducts = products.filter((product) => product.featured);

export function getConcern(slug: string) {
  return concerns.find((concern) => concern.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function productsForConcern(slug: string) {
  return products.filter((product) => product.concerns.some((concern) => concern === slug));
}

export function concernName(slug: string) {
  return getConcern(slug)?.name ?? slug;
}

export function relatedProducts(slug: string, limit = 3) {
  const product = getProduct(slug);
  if (!product) return [];

  return products
    .filter((item) => item.slug !== slug)
    .map((item) => ({
      item,
      score:
        item.concerns.filter((concern) => product.concerns.some((own) => own === concern)).length +
        (item.category === product.category ? 0.2 : 0),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function searchProducts(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  return products.filter((product) => {
    const concernNames = product.concerns.map((slug) => concernName(slug)).join(" ");
    const haystack = [product.name, product.type, product.summary, product.category, concernNames]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}
