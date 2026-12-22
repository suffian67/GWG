
export type TreatmentPricing =
    | {
        type: 'fixed'
        amount: number
    }
    | {
        type: 'range'
        min: number
        max: number
    }
    | {
        type: 'quote'
    }

export interface BookingService {
    id: string
    name: string
    pricing: TreatmentPricing
    category: string
    pagePath: string
    duration?: string
    note?: string
    packageOptions?: {
        id: string
        name: string
        price: number
        sessions: number
    }[]
}

export interface BookingPackage {
    id: string
    name: string
    category: string
    price: TreatmentPricing
    sessions: number
    pagePath: string
    description?: string
}

export interface BookingCategory {
    id: string
    name: string
    description: string
    services: BookingService[]
}

// --------------------------------------------------
// TREATMENT CATEGORIES
// --------------------------------------------------

export const bookingCategories: BookingCategory[] = [
    {
        id: 'hydrafacial',
        name: 'HydraFacial & Skin Hydration',
        description: 'Hydrating and refreshing facial experiences.',
        services: [
            {
                id: 'hydrafacial-11-steps',
                name: 'HydraFacial – 11 Steps',
                pricing: { type: 'fixed', amount: 150 },
                category: 'hydrafacial',
                pagePath: '/services/hydro-facial',
            },
            {
                id: 'diamond-glow-facial',
                name: 'Diamond Glow Facial',
                pricing: { type: 'fixed', amount: 150 },
                category: 'hydrafacial',
                pagePath: '/services/hydro-facial',
            },
            {
                id: 'hydrating-facial',
                name: 'Hydrating Facial',
                pricing: { type: 'fixed', amount: 100 },
                category: 'hydrafacial',
                pagePath: '/services/hydro-facial',
                note: 'Also featured on the Medical Grade Facials page.',
            },
        ],
    },

    {
        id: 'medical-facials',
        name: 'Medical Grade Facials',
        description: 'Customized facials for different skin needs.',
        services: [
            {
                id: 'customized-facial',
                name: 'Customized Facial',
                pricing: { type: 'fixed', amount: 100 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'age-smart-facial',
                name: 'Age Smart Facial',
                pricing: { type: 'fixed', amount: 100 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'teen-facial',
                name: 'Teen Facial',
                pricing: { type: 'fixed', amount: 90 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'anti-aging-facial',
                name: 'Anti-Aging Facial',
                pricing: { type: 'fixed', amount: 120 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'acne-treatment-facial',
                name: 'Acne Treatment Facial',
                pricing: { type: 'fixed', amount: 110 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'vitamin-c-brightening',
                name: 'Vitamin C Brightening Facial',
                pricing: { type: 'fixed', amount: 120 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'circadia-oxygen-rx',
                name: 'Circadia Oxygen RX Facial',
                pricing: { type: 'fixed', amount: 130 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'oxygen-facial',
                name: 'Oxygen Facial',
                pricing: { type: 'fixed', amount: 120 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'gold-facial',
                name: '24K Gold Facial',
                pricing: { type: 'fixed', amount: 130 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'korean-glass-glow',
                name: 'Oxygenceuticals Astrodome Korean Glass Glow Facial',
                pricing: { type: 'fixed', amount: 170 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'bridal-glow-facial',
                name: 'Bridal Glow Facial',
                pricing: { type: 'fixed', amount: 250 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
            {
                id: 'express-glow-facial',
                name: 'Express Glow Facial with Serum Infusion',
                pricing: { type: 'fixed', amount: 85 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
                duration: '45 minutes',
            },
            {
                id: 'full-back-facial',
                name: 'Full Back Facial',
                pricing: { type: 'fixed', amount: 120 },
                category: 'medical-facials',
                pagePath: '/services/medical-grade-facials',
            },
        ],
    },

    {
        id: 'microneedling',
        name: 'Microneedling & Skin Rejuvenation',
        description: 'Advanced skin-rejuvenation treatments.',
        services: [
            {
                id: 'basic-microneedling',
                name: 'Basic Microneedling',
                pricing: { type: 'range', min: 199, max: 250 },
                category: 'microneedling',
                pagePath: '/services/microneedling',
            },
            {
                id: 'microneedling-peptides',
                name: 'Microneedling with Peptides & Skin Boosters',
                pricing: { type: 'fixed', amount: 199 },
                category: 'microneedling',
                pagePath: '/services/microneedling',
            },
            {
                id: 'pdrn-microneedling',
                name: 'PDRN Salmon DNA Microneedling',
                pricing: { type: 'range', min: 250, max: 350 },
                category: 'microneedling',
                pagePath: '/services/microneedling',
            },
            {
                id: 'exosome-microneedling',
                name: 'Exosome Microneedling',
                pricing: { type: 'range', min: 350, max: 450 },
                category: 'microneedling',
                pagePath: '/services/microneedling',
            },
            {
                id: 'exosome-pdrn-microneedling',
                name: 'Microneedling with Exosomes + Salmon DNA (PDRN)',
                pricing: { type: 'fixed', amount: 550 },
                category: 'microneedling',
                pagePath: '/services/microneedling',
            },
        ],
    },

    {
        id: 'skin-resurfacing',
        name: 'Dermabrasion & Skin Resurfacing',
        description: 'Exfoliation, chemical peels and signature skin treatments.',
        services: [
            {
                id: 'microdermabrasion',
                name: 'Microdermabrasion',
                pricing: { type: 'fixed', amount: 120 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
            },
            {
                id: 'dermaplaning-led',
                name: 'Dermaplaning with Customized Mask & LED Light Therapy',
                pricing: { type: 'fixed', amount: 50 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
                duration: '30 minutes',
            },
            {
                id: 'express-peel',
                name: 'Express Peel (Gentle)',
                pricing: { type: 'range', min: 90, max: 110 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
            },
            {
                id: 'signature-chemical-peel',
                name: 'Signature Chemical Peel',
                pricing: { type: 'range', min: 120, max: 160 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
            },
            {
                id: 'mine-peel',
                name: 'MINE Peel Skin Rejuvenation',
                pricing: { type: 'fixed', amount: 200 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
            },
            {
                id: 'biorepeel',
                name: 'BioRePeel Facial',
                pricing: { type: 'fixed', amount: 130 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
                packageOptions: [
                    {
                        id: 'biorepeel-3',
                        name: 'Package of 3 sessions',
                        price: 350,
                        sessions: 3,
                    },
                ],
            },
            {
                id: 'green-sea-spicule',
                name: 'Green Sea Spicule Peel',
                pricing: { type: 'fixed', amount: 180 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
            },
            {
                id: 'aurora-microneedling',
                name: 'Aurora Signature Treatment – with Microneedling',
                pricing: { type: 'fixed', amount: 400 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
            },
            {
                id: 'aurora-ultrasound',
                name: 'Aurora Signature Treatment – with Ultrasound Infusion',
                pricing: { type: 'fixed', amount: 350 },
                category: 'skin-resurfacing',
                pagePath: '/services/dermabrasion-skin-resurfacing',
            },
        ],
    },

    {
        id: 'ipl',
        name: 'IPL & Skin Brightening',
        description: 'Personalized light-based skin treatments.',
        services: [
            {
                id: 'multi-ipl-brightening',
                name: 'Multi IPL Skin Brightening Treatment',
                pricing: { type: 'quote' },
                category: 'ipl',
                pagePath: '/services/skin-brightening',
            },
            {
                id: 'advanced-ipl-rejuvenation',
                name: 'Advanced IPL Skin Rejuvenation',
                pricing: { type: 'quote' },
                category: 'ipl',
                pagePath: '/services/ipl-therapy',
            },
            {
                id: 'ipl-acne',
                name: 'IPL Acne Treatment',
                pricing: { type: 'quote' },
                category: 'ipl',
                pagePath: '/services/ipl-therapy',
            },
            {
                id: 'ipl-rosacea',
                name: 'Rosacea & Broken Capillaries Treatment',
                pricing: { type: 'quote' },
                category: 'ipl',
                pagePath: '/services/ipl-therapy',
            },
        ],
    },

    {
        id: 'laser-hair-removal',
        name: 'Laser Hair Removal',
        description: 'Laser hair removal options for different treatment areas.',
        services: [
            {
                id: 'laser-small-areas',
                name: 'Upper Lip & Chin OR Sideburns & Forehead',
                pricing: { type: 'fixed', amount: 40 },
                category: 'laser-hair-removal',
                pagePath: '/services/laser-hair-removal',
                note: 'Per session. Choose one listed area combination.',
                packageOptions: [
                    {
                        id: 'laser-small-6',
                        name: '6 sessions',
                        price: 200,
                        sessions: 6,
                    },
                ],
            },
            {
                id: 'laser-medium-areas',
                name: 'Underarms OR Bikini Line OR Half Arms',
                pricing: { type: 'fixed', amount: 80 },
                category: 'laser-hair-removal',
                pagePath: '/services/laser-hair-removal',
                note: 'Per session. Choose one treatment area.',
                packageOptions: [
                    {
                        id: 'laser-medium-6',
                        name: '6 sessions',
                        price: 420,
                        sessions: 6,
                    },
                ],
            },
            {
                id: 'laser-large-areas',
                name: 'Full Arms OR Half Legs OR Back OR Chest',
                pricing: { type: 'fixed', amount: 100 },
                category: 'laser-hair-removal',
                pagePath: '/services/laser-hair-removal',
                note: 'Per session. Choose one treatment area.',
                packageOptions: [
                    {
                        id: 'laser-large-8',
                        name: '8 sessions',
                        price: 700,
                        sessions: 8,
                    },
                ],
            },
            {
                id: 'laser-full-body-excluding-bikini',
                name: 'Full Body – Excluding Bikini',
                pricing: { type: 'fixed', amount: 250 },
                category: 'laser-hair-removal',
                pagePath: '/services/laser-hair-removal',
                note: 'Per session.',
                packageOptions: [
                    {
                        id: 'laser-full-excluding-6',
                        name: '6 sessions',
                        price: 1200,
                        sessions: 6,
                    },
                    {
                        id: 'laser-full-excluding-8',
                        name: '8 sessions',
                        price: 1300,
                        sessions: 8,
                    },
                ],
            },
        ],
    },

    {
        id: 'algae-peel',
        name: 'Algae Peel Treatments',
        description: 'Algae-based exfoliation and hydration treatments.',
        services: [
            {
                id: 'algae-basic',
                name: 'Algae Peel Basic',
                pricing: { type: 'range', min: 120, max: 140 },
                category: 'algae-peel',
                pagePath: '/services/algae-peel',
            },
            {
                id: 'algae-hydrating-led',
                name: 'Hydrating Algae + LED Combo',
                pricing: { type: 'range', min: 140, max: 180 },
                category: 'algae-peel',
                pagePath: '/services/algae-peel',
            },
            {
                id: 'advanced-algae-therapy',
                name: 'Advanced Algae Therapy',
                pricing: { type: 'range', min: 180, max: 200 },
                category: 'algae-peel',
                pagePath: '/services/algae-peel',
            },
            {
                id: 'zena-algae-peel',
                name: 'Zena Algae Peel',
                pricing: { type: 'fixed', amount: 180 },
                category: 'algae-peel',
                pagePath: '/services/algae-peel',
            },
        ],
    },

    {
        id: 'scalp',
        name: 'Scalp Rejuvenation & Hair Restoration',
        description: 'Personalized scalp and hair-care treatments.',
        services: [
            {
                id: 'scalp-microneedling-boosters',
                name: 'Scalp Microneedling with Hair Growth Boosters',
                pricing: { type: 'fixed', amount: 250 },
                category: 'scalp',
                pagePath: '/services/scalp-rejuvenation',
            },
            {
                id: 'scalp-serum-ultrasound',
                name: 'Hair Growth Serum Infusion with Ultrasound Device + Red Light Therapy',
                pricing: { type: 'fixed', amount: 150 },
                category: 'scalp',
                pagePath: '/services/scalp-rejuvenation',
            },
            {
                id: 'scalp-derma-stamping',
                name: 'Derma Stamping with Hair Growth Serum',
                pricing: { type: 'fixed', amount: 200 },
                category: 'scalp',
                pagePath: '/services/scalp-rejuvenation',
            },
            {
                id: 'scalp-exosomes',
                name: 'Scalp Microneedling with Exosomes',
                pricing: { type: 'fixed', amount: 300 },
                category: 'scalp',
                pagePath: '/services/scalp-rejuvenation',
            },
        ],
    },

    {
        id: 'body',
        name: 'Body Treatments & Massage',
        description: 'Relaxing body treatments and massage experiences.',
        services: [
            {
                id: 'neck-back-treatment',
                name: 'Neck & Back Treatment',
                pricing: { type: 'fixed', amount: 40 },
                category: 'body',
                pagePath: '/services/body-treatments',
            },
            {
                id: 'full-body-polish',
                name: 'Full Body Polish',
                pricing: { type: 'fixed', amount: 120 },
                category: 'body',
                pagePath: '/services/body-treatments',
            },
            {
                id: 'aromatherapy-massage',
                name: 'Aromatherapy Full Body Massage',
                pricing: { type: 'fixed', amount: 110 },
                category: 'body',
                pagePath: '/services/body-treatments',
            },
            {
                id: 'hot-stone-massage',
                name: 'Hot Stone Full Body Massage',
                pricing: { type: 'fixed', amount: 120 },
                category: 'body',
                pagePath: '/services/body-treatments',
            },
            {
                id: 'lymphatic-drainage',
                name: 'Full Body Lymphatic Drainage Massage',
                pricing: { type: 'fixed', amount: 100 },
                category: 'body',
                pagePath: '/services/lymphatic-massage',
                duration: '30–60 minutes',
            },
        ],
    },
]

// --------------------------------------------------
// MULTI-SESSION PACKAGES & SPECIAL OFFERS
// --------------------------------------------------

export const bookingPackages: BookingPackage[] = [
    {
        id: 'korean-glass-glow-3',
        name: 'Korean Glass Glow Facial – Package of 3',
        category: 'Facial Packages',
        price: { type: 'fixed', amount: 450 },
        sessions: 3,
        pagePath: '/services/hydro-facial',
    },
    {
        id: 'biorepeel-package-3',
        name: 'BioRePeel Facial – Package of 3',
        category: 'Skin Resurfacing Packages',
        price: { type: 'fixed', amount: 350 },
        sessions: 3,
        pagePath: '/services/dermabrasion-skin-resurfacing',
    },
    {
        id: 'glow-starter-package',
        name: 'Glow Starter Package',
        category: 'Algae Peel Packages',
        price: { type: 'range', min: 350, max: 400 },
        sessions: 3,
        pagePath: '/services/algae-peel',
        description: 'Chemical Peel + LED Therapy.',
    },
    {
        id: 'ultimate-hydration-package',
        name: 'Ultimate Hydration Package',
        category: 'Algae Peel Packages',
        price: { type: 'fixed', amount: 350 },
        sessions: 3,
        pagePath: '/services/algae-peel',
        description: 'Algae Peel + Hydrating Add-Ons + LED.',
    },
    {
        id: 'laser-full-excluding-offer',
        name: 'Full Body Laser Hair Removal – Excluding Bikini',
        category: 'Laser Hair Removal Offers',
        price: { type: 'fixed', amount: 999 },
        sessions: 8,
        pagePath: '/services/laser-hair-removal',
        description: 'Limited-time offer.',
    },
    {
        id: 'laser-full-including-offer',
        name: 'Full Body Laser Hair Removal – Including Bikini',
        category: 'Laser Hair Removal Offers',
        price: { type: 'fixed', amount: 1200 },
        sessions: 8,
        pagePath: '/services/laser-hair-removal',
        description: 'Limited-time offer.',
    },
]

// --------------------------------------------------
// HELPER FUNCTIONS
// --------------------------------------------------

export function getPriceLabel(pricing: TreatmentPricing): string {
    switch (pricing.type) {
        case 'fixed':
            return `$${pricing.amount}`

        case 'range':
            return `$${pricing.min}–$${pricing.max}`

        case 'quote':
            return 'Call for Pricing'
    }
}

export function getAllBookingServices(): BookingService[] {
    return bookingCategories.flatMap((category) => category.services)
}

export function getBookingService(id: string): BookingService | undefined {
    return getAllBookingServices().find((service) => service.id === id)
}

export function getBookingPackage(id: string): BookingPackage | undefined {
    return bookingPackages.find((item) => item.id === id)
}
