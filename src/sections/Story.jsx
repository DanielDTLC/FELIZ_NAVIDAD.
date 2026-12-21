import config from '../data/config'
import Timeline, { LoveCounter } from '../components/Timeline'
import { SectionHeader, NextChapter } from '../components/ChapterParts'

export default function Story({ onNavigate }) {
  return (
    <div className="section section-paper section-story">
      <SectionHeader id="story" subtitle={config.storyIntro} />
      <LoveCounter />
      <Timeline />
      <NextChapter current="story" onNavigate={onNavigate} />
    </div>
  )
}
