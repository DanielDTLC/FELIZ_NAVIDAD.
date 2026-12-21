import LoveLetter from '../components/LoveLetter'
import Snowfall from '../components/Snowfall'
import { SectionHeader, NextChapter } from '../components/ChapterParts'

export default function Letter({ progress, onNavigate }) {
  return (
    <div className="section section-wine section-letter">
      <Snowfall density={0.45} />
      <SectionHeader id="letter" tone="dark" title="Mi carta para ti" subtitle="Escrita con todo mi cariño, para que la leas sin prisa." />
      <LoveLetter onOpened={progress.markLetter} />
      <NextChapter current="letter" onNavigate={onNavigate} tone="dark" />
    </div>
  )
}
