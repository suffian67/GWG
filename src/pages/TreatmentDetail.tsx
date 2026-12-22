
// import { useParams, Link, Navigate } from 'react-router-dom'
// import { ArrowLeft, Check, Phone } from 'lucide-react'
// import {
//   getCategory,
//   getTreatment,
//   isFaceTreatment,
//   treatmentsIn,
// } from '@/lib/treatments'
// import { site } from '@/lib/site'
// import { BookLink } from '@/components/book-link'
// import { TreatmentCard } from '@/components/treatment-card'
// import { CtaBand } from '@/components/cta-band'

// export default function TreatmentPage() {
//   const { slug } = useParams<{ slug: string }>()

//   const t = slug ? getTreatment(slug) : undefined

//   if (!t) {
//     return <Navigate to="/404" replace />
//   }

//   const category = getCategory(t.category)

//   if (!category) {
//     return <Navigate to="/404" replace />
//   }

//   const related = treatmentsIn(t.category)
//     .filter((r) => r.slug !== t.slug)
//     .slice(0, 3)

//   const callOnly = t.price.toLowerCase().startsWith('call')
//   const bookHref = `/contact?treatment=${t.slug}#book`

//   const included = [
//     isFaceTreatment(t.category) && 'Consultation with our team',
//     isFaceTreatment(t.category) && 'LED light therapy',
//     t.category === 'massage' && 'Non-RMT massage therapy',
//     t.category === 'laser-ipl' && 'Personalized pricing & package options',
//     'Calm, private treatment room',
//   ].filter(Boolean) as string[]

//   return (
//     <>
//       <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
//         <img
//           src={t.image}
//           alt=""
//           fetchPriority="high"
//           className="absolute inset-0 -z-20 h-full w-full object-cover"
//         />

//         <div
//           className="absolute inset-0 -z-10 bg-ink/75"
//           aria-hidden="true"
//         />

//         <div className="mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24">
//           <Link
//             to={`/services#${category.id}`}
//             className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-rose hover:underline"
//           >
//             <ArrowLeft className="size-4" aria-hidden="true" />
//             {category.name}
//           </Link>

//           <h1 className="mt-6 max-w-4xl animate-in fade-in slide-in-from-bottom-6 font-serif text-5xl leading-[1.05] text-balance duration-700 md:text-7xl">
//             {t.name}
//           </h1>

//           <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/80">
//             {t.summary}
//           </p>
//         </div>
//       </section>

//       <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[3fr_2fr] lg:gap-16">
//         <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
//           <img
//             src={t.image}
//             alt={`${t.name} at Go with the Glow`}
//             loading="lazy"
//             className="absolute inset-0 h-full w-full object-cover"
//           />
//         </div>

//         <aside className="flex flex-col gap-8 rounded-[2rem] bg-card p-8 ring-1 ring-border md:p-10 lg:sticky lg:top-28 lg:self-start">
//           <div>
//             <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
//               Price
//             </p>
//             <p className="mt-2 font-serif text-4xl text-primary">
//               {t.price}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
//               Included
//             </p>

//             <ul className="mt-4 flex flex-col gap-3">
//               {included.map((item) => (
//                 <li key={item} className="flex items-center gap-3 text-sm">
//                   <Check className="size-4 text-primary" aria-hidden="true" />
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="flex flex-col gap-3">
//             <BookLink href={bookHref} size="lg" className="w-full" />

//             <a
//               href={site.phoneHref}
//               className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-border text-sm uppercase tracking-[0.18em] hover:bg-secondary"
//             >
//               <Phone className="size-4" aria-hidden="true" />
//               {callOnly ? 'Call for pricing' : 'Call to book'}
//             </a>
//           </div>
//         </aside>
//       </section>

//       {related.length > 0 && (
//         <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
//           <h2 className="font-serif text-4xl">You may also love</h2>

//           <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {related.map((r) => (
//               <li key={r.slug}>
//                 <TreatmentCard treatment={r} />
//               </li>
//             ))}
//           </ul>
//         </section>
//       )}

//       <CtaBand />
//     </>
//   )
// }
