import { Star } from 'lucide-react'

export default function Stars({ count = 5 }) {
  return (
    <div className="stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, index) => (
        <Star key={index} size={16} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  )
}
