import FinalGift from '../components/FinalGift'

export default function Final({ progress }) {
  return (
    <div className="section section-final">
      <FinalGift onOpened={progress.markGift} />
    </div>
  )
}
