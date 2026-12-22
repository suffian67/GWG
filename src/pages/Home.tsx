import { Approach } from '@/components/home/approach'
import { CtaBand } from '@/components/cta-band'
import { Benefits } from '@/components/home/benefits'
import { FeelGrid } from '@/components/home/feel-grid'
import { HomeHero } from '@/components/home/hero'
import { TreatmentPackages } from '@/components/home/package-slider'
import { SignatureTreatments } from '@/components/home/signature'
import { Welcome } from '@/components/home/welcome'
import { treatmentsIn } from '@/lib/treatments'

export default function Home() {
  const sliderItems = [
    ...treatmentsIn('massage'),
    ...treatmentsIn('packages'),
  ]

  return (
    <>
      <HomeHero />
      <Welcome />
      <FeelGrid />
      <SignatureTreatments />
      <Benefits />
      <TreatmentPackages />
      <Approach />
      <CtaBand />
    </>
  )
}