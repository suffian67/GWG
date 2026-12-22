// import { categories, treatmentsIn } from '@/lib/treatments'
// import { PageHero } from '@/components/page-hero'
// import { SectionHeading } from '@/components/section-heading'
// import { TreatmentCard } from '@/components/treatment-card'
// import { CtaBand } from '@/components/cta-band'
// import { BookLink } from '@/components/book-link'
// import { site } from '@/lib/site'
// import { Link } from 'react-router-dom'

// export default function ServicesPage() {
//   return (
//     <>
//       <PageHero
//         eyebrow="Services"
//         title="Our treatment menu"
//         description="All face treatments include a consultation and LED light therapy."
//         image="/images/gold-facial.jpg"
//       >
//         <BookLink size="lg" />
//       </PageHero>

//       <nav
//         aria-label="Treatment categories"
//         className="sticky top-20 z-30 border-b border-border bg-background/95 backdrop-blur"
//       >
//         <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 md:px-8">
//           {categories.map((c) => (
//             <li key={c.id} className="shrink-0">
//               <Link
//                 to={`#${c.id}`}
//                 className="block rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
//               >
//                 {c.name}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </nav>

//       <div className="mx-auto flex max-w-7xl flex-col gap-24 px-5 py-20 md:px-8 md:py-28">
//         {categories.map((c) => (
//           <section key={c.id} id={c.id} className="scroll-mt-40">
//             <SectionHeading
//               eyebrow={c.feeling}
//               title={c.name}
//               description={c.blurb}
//             />

//             {c.id === 'massage' && (
//               <p className="mt-3 text-sm text-muted-foreground">
//                 Massage therapies are non-RMT.
//               </p>
//             )}

//             {c.id === 'laser-ipl' && (
//               <p className="mt-3 text-sm text-muted-foreground">
//                 Please{' '}
//                 <a
//                   href={site.phoneHref}
//                   className="text-primary underline underline-offset-4"
//                 >
//                   call {site.phone}
//                 </a>{' '}
//                 for prices and packages.
//               </p>
//             )}

//             <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//               {treatmentsIn(c.id).map((t) => (
//                 <li key={t.slug}>
//                   <TreatmentCard treatment={t} />
//                 </li>
//               ))}
//             </ul>
//           </section>
//         ))}
//       </div>

//       <CtaBand />
//     </>
//   )
// }
