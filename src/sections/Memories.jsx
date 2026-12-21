import MemoryGallery from '../components/MemoryGallery'
import { SectionHeader, NextChapter } from '../components/ChapterParts'

export default function Memories({ onNavigate }) {
  return (
    <div className="section section-paper section-memories">
      <SectionHeader id="memories" subtitle="Nuestro álbum de Navidad. Toca cualquier foto para verla de cerquita." />
      <MemoryGallery />
      <NextChapter current="memories" onNavigate={onNavigate} />
    </div>
  )
}
