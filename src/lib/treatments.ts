export type CategoryId =
  | 'facials'
  | 'massage'
  | 'laser-ipl'
  | 'microneedling'
  | 'algae-peels'
  | 'packages'

export type Category = {
  id: CategoryId
  name: string
  feeling: string
  blurb: string
  image: string
}

export type Treatment = {
  slug: string
  name: string
  category: CategoryId
  price: string
  summary: string
  image: string
}

export const categories: Category[] = [
  {
    id: 'facials',
    name: 'Facial Treatments',
    feeling: 'Restore',
    blurb: 'Results-driven facials and peels, each including consultation and LED light therapy.',
    image: '/images/facial.jpg',
  },
  {
    id: 'massage',
    name: 'Massage Therapies',
    feeling: 'Release',
    blurb: 'Non-RMT massage therapies to ease tension, boost circulation and quiet the mind.',
    image: '/images/massage.jpg',
  },
  {
    id: 'laser-ipl',
    name: 'Laser & IPL',
    feeling: 'Refine',
    blurb: 'Advanced laser hair removal and Intense Pulsed Light therapies for clearer, even skin.',
    image: '/images/laser.jpg',
  },
  {
    id: 'microneedling',
    name: 'Microneedling',
    feeling: 'Renew',
    blurb: 'Collagen-inducing microneedling, with exosome and Salmon DNA (PDRN) options.',
    image: '/images/microneedling.jpg',
  },
  {
    id: 'algae-peels',
    name: 'Algae Peels',
    feeling: 'Revive',
    blurb: 'Gentle, botanical algae peels for refreshed, hydrated and luminous skin.',
    image: '/images/algae.jpg',
  },
  {
    id: 'packages',
    name: 'Packages',
    feeling: 'Glow',
    blurb: 'Multi-session series designed for lasting, visible results.',
    image: '/images/skincare.jpg',
  },
]

const callForPrice = 'Call for prices & packages'

export const treatments: Treatment[] = [
  // Facials
  { slug: 'customized-facial', name: 'Customized Facial', category: 'facials', price: '$100', image: '/images/facial.jpg', summary: 'A facial tailored to your skin on the day, addressing your unique concerns for a balanced, refreshed complexion.' },
  { slug: 'anti-aging-facial', name: 'Anti-Aging Facial', category: 'facials', price: '$110', image: '/images/gold-facial.jpg', summary: 'Targets the visible signs of aging, helping skin look firmer, smoother and more youthful.' },
  { slug: 'age-smart-facial', name: 'Age Smart Facial', category: 'facials', price: '$100', image: '/images/facial.jpg', summary: 'A smart, preventative approach to aging skin that supports resilience and long-term skin health.' },
  { slug: 'acne-treatment', name: 'Acne Treatment', category: 'facials', price: '$110', image: '/images/hydra.jpg', summary: 'A clarifying treatment focused on congestion and breakouts, helping calm and clear acne-prone skin.' },
  { slug: 'vitamin-c-brightening-facial', name: 'Vitamin C Brightening Facial', category: 'facials', price: '$120', image: '/images/skincare.jpg', summary: 'An antioxidant-rich facial that helps brighten dullness and even out tone for a radiant finish.' },
  { slug: 'circadia-oxygen-rx-facial', name: 'Circadia Oxygen RX Facial', category: 'facials', price: '$130', image: '/images/hydra.jpg', summary: 'An age-defying oxygen facial by Circadia that revitalizes tired skin for a fresh, healthy glow.' },
  { slug: 'bio-repeel-facial', name: 'Bio Repeel Facial', category: 'facials', price: '$130 · Package of 3 ($350)', image: '/images/algae.jpg', summary: 'Known as the "kind peel" — a gentle, effective peel that renews skin with minimal downtime.' },
  { slug: 'korean-glass-glow-facial', name: 'Oxygenceuticals Astrodome Korean Glass Glow Facial', category: 'facials', price: '$170 · Package of 3 ($450)', image: '/images/gold-facial.jpg', summary: 'A signature Oxygenceuticals facial inspired by Korean "glass skin" — deeply hydrated, dewy and luminous.' },
  { slug: 'hydrating-facial', name: 'Hydrating Facial', category: 'facials', price: '$100', image: '/images/hydra.jpg', summary: 'Replenishes moisture and soothes dry or dehydrated skin, leaving it soft, plump and comfortable.' },
  { slug: 'express-peel', name: 'Express Peel', category: 'facials', price: '$90–$110', image: '/images/algae.jpg', summary: 'A gentle, quick peel that refreshes the skin surface for an instantly smoother, brighter look.' },
  { slug: 'signature-chemical-peel', name: 'Signature Chemical Peel', category: 'facials', price: '$120–$160', image: '/images/skincare.jpg', summary: 'Our signature peel to resurface the skin, improving texture, tone and clarity.' },
  { slug: 'teen-facial', name: 'Teen Facial', category: 'facials', price: '$90', image: '/images/facial.jpg', summary: 'A gentle, educational facial designed for young skin and the concerns that come with it.' },
  { slug: 'microdermabrasion', name: 'Microdermabrasion', category: 'facials', price: '$120', image: '/images/hydra.jpg', summary: 'Mechanical exfoliation that buffs away dull surface cells to reveal smoother, more refined skin.' },
  { slug: '24k-gold-facial', name: '24K Gold Facial', category: 'facials', price: '$130', image: '/images/gold-facial.jpg', summary: 'A luxurious facial featuring 24K gold for a radiant, lifted and indulgent glow.' },
  { slug: 'oxygen-facial', name: 'Oxygen Facial', category: 'facials', price: '$120', image: '/images/hydra.jpg', summary: 'Oxygen-infused treatment that refreshes and hydrates, leaving skin visibly revived.' },
  { slug: 'hydra-facial', name: 'Hydra Facial', category: 'facials', price: '$130', image: '/images/hydra.jpg', summary: 'Cleanses, exfoliates and hydrates in one treatment for clean, glowing, deeply nourished skin.' },
  { slug: 'full-back-facial', name: 'Full Back Facial', category: 'facials', price: '$120', image: '/images/massage.jpg', summary: 'A deep-cleansing facial for the back — perfect for hard-to-reach areas prone to congestion.' },
  { slug: 'medical-grade-facials', name: 'Medical Grade Facials', category: 'facials', price: 'Contact for pricing', image: '/images/facial.jpg', summary: 'Personalized, results-focused facial treatments using professional skincare approaches to address individual skin concerns and support healthier-looking skin.',},


  // Laser & IPL
  { slug: 'laser-hair-removal', name: 'Advanced Laser Hair Removal', category: 'laser-ipl', price: callForPrice, image: '/images/laser.jpg', summary: 'Advanced laser hair removal services for smoother skin and long-lasting reduction of unwanted hair.' },
  { slug: 'ipl-skin-rejuvenation', name: 'Advanced IPL Skin Rejuvenation', category: 'laser-ipl', price: callForPrice, image: '/images/laser.jpg', summary: 'Intense Pulsed Light therapy that helps refresh and rejuvenate the overall appearance of your skin.' },
  { slug: 'ipl-acne-removal', name: 'IPL Acne Removal', category: 'laser-ipl', price: callForPrice, image: '/images/laser.jpg', summary: 'Light-based treatment to help reduce acne and support clearer skin.' },
  { slug: 'pigmentation-correction', name: 'Pigmentation Correction', category: 'laser-ipl', price: callForPrice, image: '/images/laser.jpg', summary: 'Targets uneven pigmentation and dark spots for a more even, luminous skin tone.' },
  { slug: 'skin-rejuvenation', name: 'Skin Rejuvenation', category: 'laser-ipl', price: callForPrice, image: '/images/laser.jpg', summary: 'Advanced skin rejuvenation to improve tone and texture for a refreshed complexion.' },
  { slug: 'rosacea-broken-capillaries', name: 'Rosacea & Broken Capillaries Therapy', category: 'laser-ipl', price: callForPrice, image: '/images/laser.jpg', summary: 'Intense Pulsed Light therapy for rosacea and broken capillaries, helping reduce visible redness.' },
  {
    slug: 'multi-ipl-skin-brightening-treatment',
    name: 'Multi IPL Skin Brightening Treatment',
    category: 'laser-ipl',
    price: callForPrice,
    image: '/images/laser.jpg',
    summary: 'An advanced IPL-based treatment designed to target uneven pigmentation, improve skin tone and promote a brighter, more even-looking complexion.',
  },


  // Microneedling
  { slug: 'microneedling-basic', name: 'Microneedling — Basic', category: 'microneedling', price: '$199–$250', image: '/images/microneedling.jpg', summary: 'Stimulates natural collagen production to improve skin texture, fine lines and overall radiance.' },
  { slug: 'microneedling-exosomes', name: 'Microneedling with Exosomes', category: 'microneedling', price: '$350–$500', image: '/images/microneedling.jpg', summary: 'Microneedling paired with exosomes to elevate skin renewal and amplify your results.' },
  { slug: 'microneedling-salmon-dna', name: 'Microneedling + Salmon DNA (PDRN)', category: 'microneedling', price: '$250–$400', image: '/images/microneedling.jpg', summary: 'Microneedling combined with Salmon DNA (PDRN) to support skin repair, hydration and glow.' },

  // Algae peels
  { slug: 'algae-peel-basic', name: 'Algae Peel Basic', category: 'algae-peels', price: '$120–$140', image: '/images/algae.jpg', summary: 'A botanical algae peel that gently renews the skin for a fresh, smooth complexion.' },
  { slug: 'hydrating-algae-led-combo', name: 'Hydrating Algae + LED Combo', category: 'algae-peels', price: '$140–$180', image: '/images/algae.jpg', summary: 'An algae peel combined with hydration and LED therapy for calm, plump, glowing skin.' },
  { slug: 'advanced-algae-therapy', name: 'Advanced Algae Therapy', category: 'algae-peels', price: '$180–$200', image: '/images/algae.jpg', summary: 'Our most intensive algae treatment for deeper renewal and visible refinement.' },

  // Packages
  { slug: 'glow-starter-package', name: 'Glow Starter Package', category: 'packages', price: '$350–$400', image: '/images/skincare.jpg', summary: 'Chemical Peel + LED Therapy across 3 sessions — the perfect introduction to your glow journey.' },
  { slug: 'ultimate-hydration-package', name: 'Ultimate Hydration Package', category: 'packages', price: '$350', image: '/images/hydra.jpg', summary: 'Algae Peel + Hydrating Add-Ons + LED across 3 sessions for deeply quenched, luminous skin.' },

  // Massage (NON RMT)
  { slug: 'neck-and-back-massage', name: 'Neck & Back Massage', category: 'massage', price: '$40', image: '/images/massage.jpg', summary: 'A focused massage that melts away tension in the neck, shoulders and back.' },
  { slug: 'lymph-drainage-massage', name: 'Full Body Lymph Drainage Massage', category: 'massage', price: '$100', image: '/images/massage.jpg', summary: 'Gentle, rhythmic full body massage to support lymphatic flow and help you feel lighter.' },
  { slug: 'aromatherapy-massage', name: 'Aroma Therapy Full Body Massage', category: 'massage', price: '$110', image: '/images/massage.jpg', summary: 'A full body massage with aromatic essential oils to relax the body and calm the mind.' },
  { slug: 'hot-stone-massage', name: 'Hot Stones Full Body Massage', category: 'massage', price: '$120', image: '/images/hot-stones.jpg', summary: 'Warm stones and soothing strokes ease deep muscle tension for total relaxation.' },
  { slug: 'full-body-polish', name: 'Full Body Polish', category: 'massage', price: '$120', image: '/images/hot-stones.jpg', summary: 'A full body exfoliating polish that leaves skin silky-smooth, soft and glowing.' },
]

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug)
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!
}

export function treatmentsIn(id: CategoryId) {
  return treatments.filter((t) => t.category === id)
}

export const isFaceTreatment = (c: CategoryId) =>
  c === 'facials' || c === 'microneedling' || c === 'algae-peels' || c === 'packages'
