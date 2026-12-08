import { useEffect, useState } from 'react'

// Phone-sized viewports are below Tailwind's md breakpoint (768px).
const phoneQuery = '(max-width: 767px)'

// Tracks whether the viewport is phone-sized, and updates when it is resized.
export default function useIsPhone() {
  const [isPhone, setIsPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(phoneQuery).matches)

  useEffect(() => {
    const query = window.matchMedia(phoneQuery)
    const update = () => setIsPhone(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return isPhone
}
