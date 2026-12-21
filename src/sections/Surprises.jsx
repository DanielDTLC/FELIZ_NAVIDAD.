import { surprises } from '../data/surprises'
import SurpriseBox from '../components/SurpriseBox'
import Snowfall from '../components/Snowfall'
import { StarField } from '../components/SceneArt'
import { SectionHeader, NextChapter } from '../components/ChapterParts'

export default function Surprises({ progress, onNavigate }) {
  const found = progress.surprises.filter((id) => surprises.some((s) => s.id === id)).length
  return (
    <div className="section section-night section-surprises">
      <StarField count={80} seed={5} />
      <Snowfall density={0.5} />
      <SectionHeader
        id="surprises"
        tone="dark"
        subtitle={`Regalitos, sobres y secretos escondidos. Llevas ${found} de ${surprises.length} abiertos.`}
      />
      <div className="surprise-grid">
        {surprises.map((s) => (
          <SurpriseBox
            key={s.id}
            surprise={s}
            discovered={progress.surprises.includes(s.id)}
            onOpen={progress.openSurprise}
            secretsFound={progress.secrets.length}
          />
        ))}
      </div>
      <p className="surprises-footnote">Psst… hay más secretos escondidos en el pueblito navideño del inicio ✨</p>
      <NextChapter current="surprises" onNavigate={onNavigate} tone="dark" />
    </div>
  )
}
