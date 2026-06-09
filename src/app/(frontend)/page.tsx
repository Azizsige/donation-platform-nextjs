import HeroSection from '@/components/sections/home/HeroSection'
import StatsBar from '@/components/sections/home/StatsBar'
import ProgramHighlight from '@/components/sections/home/ProgramHighlight'
import AboutSnippet from '@/components/sections/home/AboutSnippet'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ProgramHighlight />
      <AboutSnippet />
    </>
  )
}
